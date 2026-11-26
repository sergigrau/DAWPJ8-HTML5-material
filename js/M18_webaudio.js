const botoIniciar = document.getElementById('iniciar');
const botoAturar = document.getElementById('aturar');
const entradaFrequencia = document.getElementById('frequencia');
const entradaVolum = document.getElementById('volum');
const seleccioFormaOna = document.getElementById('formaOna');
const valorFrequencia = document.getElementById('valorFrequencia');
const valorVolum = document.getElementById('valorVolum');
const canvas = document.getElementById('visualitzacio');
const contextCanvas = canvas.getContext('2d');
const estat = document.getElementById('estat');

let contextAudio;
let oscillator;
let nodeGuany;
let nodeAnalitzador;
let mostraAnimacio;
let dadesOna;

function actualitzarValors() {
  valorFrequencia.value = `${entradaFrequencia.value} Hz`;
  valorVolum.value = Number(entradaVolum.value).toFixed(2);
}

function dibuixarOna() {
  if (!nodeAnalitzador || !contextCanvas || !dadesOna) return;
  nodeAnalitzador.getByteTimeDomainData(dadesOna);
  contextCanvas.clearRect(0, 0, canvas.width, canvas.height);
  contextCanvas.beginPath();
  contextCanvas.strokeStyle = '#f47d31';
  contextCanvas.lineWidth = 2;

  const pas = canvas.width / dadesOna.length;
  for (let i = 0; i < dadesOna.length; i++) {
    const x = i * pas;
    const y = (dadesOna[i] / 255) * canvas.height;
    if (i === 0) contextCanvas.moveTo(x, y);
    else contextCanvas.lineTo(x, y);
  }
  contextCanvas.stroke();
  mostraAnimacio = requestAnimationFrame(dibuixarOna);
}

entradaFrequencia.addEventListener('input', () => {
  actualitzarValors();
  if (oscillator && contextAudio) {
    oscillator.frequency.setTargetAtTime(
      Number(entradaFrequencia.value),
      contextAudio.currentTime,
      0.015
    );
  }
});

entradaVolum.addEventListener('input', () => {
  actualitzarValors();
  if (nodeGuany && contextAudio) {
    nodeGuany.gain.setTargetAtTime(
      Number(entradaVolum.value),
      contextAudio.currentTime,
      0.015
    );
  }
});

seleccioFormaOna.addEventListener('change', () => {
  if (oscillator) oscillator.type = seleccioFormaOna.value;
});

botoIniciar.addEventListener('click', async () => {
  botoIniciar.disabled = true;
  try {
    contextAudio ??= new AudioContext();
    await contextAudio.resume();

    const nouOscillator = contextAudio.createOscillator();
    const nouGuany = contextAudio.createGain();
    const nouAnalitzador = contextAudio.createAnalyser();
    nouAnalitzador.fftSize = 2048;
    nouOscillator.type = seleccioFormaOna.value;
    nouOscillator.frequency.value = Number(entradaFrequencia.value);
    nouGuany.gain.setValueAtTime(0, contextAudio.currentTime);
    nouOscillator.connect(nouGuany);
    nouGuany.connect(nouAnalitzador);
    nouAnalitzador.connect(contextAudio.destination);
    nouOscillator.start();
    nouGuany.gain.setTargetAtTime(Number(entradaVolum.value), contextAudio.currentTime, 0.02);

    oscillator = nouOscillator;
    nodeGuany = nouGuany;
    nodeAnalitzador = nouAnalitzador;
    dadesOna = new Uint8Array(nouAnalitzador.fftSize);
    oscillator.addEventListener('ended', () => {
      oscillator = null;
      nodeGuany = null;
      nodeAnalitzador = null;
      dadesOna = null;
      cancelAnimationFrame(mostraAnimacio);
      contextCanvas?.clearRect(0, 0, canvas.width, canvas.height);
      botoIniciar.disabled = false;
      botoAturar.disabled = true;
      estat.textContent = 'So aturat.';
    }, { once: true });

    botoAturar.disabled = false;
    estat.textContent = 'So en reproducció.';
    dibuixarOna();
  } catch (error) {
    botoIniciar.disabled = false;
    estat.textContent = `No s’ha pogut iniciar l’àudio: ${error.message}`;
    console.error('Error iniciant Web Audio:', error);
  }
});

botoAturar.addEventListener('click', () => {
  if (!oscillator || !contextAudio || !nodeGuany) return;
  botoAturar.disabled = true;
  estat.textContent = 'Aturant el so...';
  const ara = contextAudio.currentTime;
  nodeGuany.gain.cancelScheduledValues(ara);
  nodeGuany.gain.setTargetAtTime(0, ara, 0.02);
  oscillator.stop(ara + 0.1);
});

actualitzarValors();
if (!window.AudioContext) {
  estat.textContent = 'Aquest navegador no suporta Web Audio API.';
} else if (!contextCanvas) {
  estat.textContent = 'Canvas 2D no està disponible per visualitzar l’ona.';
  botoIniciar.disabled = false;
} else {
  estat.textContent = 'Prem «Inicia el so» per començar.';
  botoIniciar.disabled = false;
}
