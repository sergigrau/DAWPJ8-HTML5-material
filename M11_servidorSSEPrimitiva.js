const http = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

const port = Number(process.env.PORT) || 8888;
const pagePath = path.join(__dirname, 'M11_server_sent_events.html');
const cssPath = path.join(__dirname, 'css', 'estils.css');

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' });
    response.end('Method not allowed');
    return;
  }

  if (requestUrl.pathname === '/events') {
    sendSSE(response);
    return;
  }

  try {
    if (requestUrl.pathname === '/css/estils.css') {
      response.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
      response.end(await readFile(cssPath));
      return;
    }

    if (requestUrl.pathname === '/' || requestUrl.pathname === '/M11_server_sent_events.html') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(await readFile(pagePath));
      return;
    }

    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  } catch (error) {
    console.error('Error servint un fitxer:', error);
    if (!response.headersSent) response.writeHead(500);
    response.end('Internal server error');
  }
});

server.listen(port, () => {
  console.log(`Servidor SSE disponible a http://localhost:${port}`);
});

function sendSSE(response) {
  response.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive'
  });
  response.flushHeaders();

  const nombres = new Set();
  let eventId = 0;
  const timer = setInterval(() => {
    let nombre;
    do {
      nombre = Math.floor(Math.random() * 49) + 1;
    } while (nombres.has(nombre));

    nombres.add(nombre);
    response.write(`id: ${++eventId}\ndata: ${nombre}\n\n`);

    if (nombres.size === 6) {
      clearInterval(timer);
      response.end();
    }
  }, 1000);

  response.on('close', () => clearInterval(timer));
}
