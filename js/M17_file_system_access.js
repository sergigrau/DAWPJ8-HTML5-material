const botoObrir = document.getElementById('obrir');
const botoDesar = document.getElementById('desar');
const botoDesarCom = document.getElementById('desarCom');
const campContingut = document.getElementById('contingut');
const etiquetaFitxer = document.getElementById('fitxerActual');
const estat = document.getElementById('estat');
let gestorFitxer;

const opcionsFitxer = {
  types: [{
    description: 'Fitxers de text',
    accept: { 'text/plain': ['.txt', '.md'] }
  }]
};

function mostrarError(accio, error) {
  if (error.name === 'AbortError') {
    estat.textContent = 'S’ha cancel·lat l’acció.';
    return;
  }
  estat.textContent = `Error en ${accio}: ${error.message}`;
  console.error(`Error en ${accio}:`, error);
}

async function obrirFitxer() {
  try {
    const [gestor] = await window.showOpenFilePicker(opcionsFitxer);
    gestorFitxer = gestor;
    const fitxer = await gestorFitxer.getFile();
    campContingut.value = await fitxer.text();
    etiquetaFitxer.textContent = `Fitxer obert: ${gestorFitxer.name}`;
    estat.textContent = 'Fitxer carregat. Pots editar-lo i desar els canvis.';
  } catch (error) {
    mostrarError('l’obertura del fitxer', error);
  }
}

async function desarFitxer(gestor) {
  const escriptor = await gestor.createWritable();
  await escriptor.write(campContingut.value);
  await escriptor.close();
  gestorFitxer = gestor;
  etiquetaFitxer.textContent = `Fitxer actual: ${gestorFitxer.name}`;
  estat.textContent = 'Canvis desats al fitxer.';
}

async function desar() {
  try {
    const gestor = gestorFitxer || await window.showSaveFilePicker({
      ...opcionsFitxer,
      suggestedName: 'notes.txt'
    });
    await desarFitxer(gestor);
  } catch (error) {
    mostrarError('el desament del fitxer', error);
  }
}

async function desarCom() {
  try {
    const gestor = await window.showSaveFilePicker({
      ...opcionsFitxer,
      suggestedName: gestorFitxer?.name || 'notes.txt'
    });
    await desarFitxer(gestor);
  } catch (error) {
    mostrarError('el desament del fitxer', error);
  }
}

function iniciar() {
  if (!window.isSecureContext) {
    estat.textContent = 'Aquesta API necessita HTTPS o localhost.';
    return;
  }
  if (!window.showOpenFilePicker || !window.showSaveFilePicker) {
    estat.textContent = 'Aquest navegador no implementa File System Access API.';
    return;
  }

  campContingut.disabled = false;
  botoObrir.disabled = false;
  botoDesar.disabled = false;
  botoDesarCom.disabled = false;
  estat.textContent = 'API disponible. Els selectors de fitxer s’obren en prémer els botons.';
}

botoObrir.addEventListener('click', obrirFitxer);
botoDesar.addEventListener('click', desar);
botoDesarCom.addEventListener('click', desarCom);
iniciar();
