const contingut = document.getElementById('content');
const infoEstat = document.getElementById('stateInfo');

const ESTATS = {
  home: { pagina: 'home', titol: 'Home', missatge: 'Benvingut a la pàgina principal' },
  p1: { pagina: 'p1', titol: 'Pàgina 1', missatge: 'Contingut de la pàgina 1' },
  p2: { pagina: 'p2', titol: 'Pàgina 2', missatge: 'Contingut de la pàgina 2' },
  replaced: { pagina: 'replaced', titol: 'Replaced', missatge: 'URL reemplaçada amb replaceState' }
};

function urlPerPagina(pagina) {
  const url = new URL(location.href);
  url.searchParams.set('pagina', pagina);
  return `${url.pathname}${url.search}${url.hash}`;
}

function mostraEstat(pagina) {
  const estat = ESTATS[pagina] || ESTATS.home;
  document.title = `${estat.titol} — M14`;
  const titol = document.createElement('h2');
  titol.textContent = estat.titol;
  const missatge = document.createElement('p');
  missatge.textContent = estat.missatge;
  const dadaEstat = document.createElement('p');
  const etiqueta = document.createElement('strong');
  etiqueta.textContent = 'State.pagina: ';
  dadaEstat.append(etiqueta, estat.pagina);
  contingut.replaceChildren(titol, missatge, dadaEstat);
  infoEstat.textContent = `history.length=${history.length} | location.pathname=${location.pathname} | history.state=${JSON.stringify(history.state)}`;
}

function navega(pagina, reemplaça = false) {
  const estat = ESTATS[pagina];
  if (!estat) return;
  const url = urlPerPagina(pagina);
  if (reemplaça) {
    history.replaceState(estat, estat.titol, url);
  } else {
    history.pushState(estat, estat.titol, url);
  }
  mostraEstat(pagina);
}

document.getElementById('btn-home').addEventListener('click', () => navega('home'));
document.getElementById('btn-1').addEventListener('click', () => navega('p1'));
document.getElementById('btn-2').addEventListener('click', () => navega('p2'));
document.getElementById('btn-replace').addEventListener('click', () => navega('replaced', true));

window.addEventListener('popstate', event => {
  const pagina = event.state?.pagina || new URL(location.href).searchParams.get('pagina');
  mostraEstat(ESTATS[pagina] ? pagina : 'home');
});

const paginaInicial = new URL(location.href).searchParams.get('pagina');
const inicial = ESTATS[paginaInicial] ? paginaInicial : 'home';
history.replaceState(ESTATS[inicial], ESTATS[inicial].titol, urlPerPagina(inicial));
mostraEstat(inicial);
