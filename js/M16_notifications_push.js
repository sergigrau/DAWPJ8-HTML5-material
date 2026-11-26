const botoPermetre = document.getElementById('permetre');
const botoNotificar = document.getElementById('notificar');
const botoSubscriure = document.getElementById('subscriure');
const botoCancelSubscriure = document.getElementById('cancelSubscriure');
const campClauVapid = document.getElementById('clauVapid');
const estat = document.getElementById('estat');
let registreSW;

function mostrarError(accio, error) {
  if (error.name === 'AbortError') {
    estat.textContent = 'S’ha cancel·lat l’acció.';
    return;
  }
  estat.textContent = `Error en ${accio}: ${error.message}`;
  console.error(`Error en ${accio}:`, error);
}

async function actualitzarSubscripcio() {
  const subscripcio = await registreSW.pushManager.getSubscription();
  botoSubscriure.disabled = Boolean(subscripcio);
  botoCancelSubscriure.disabled = !subscripcio;
  return subscripcio;
}

function descodificarClauVapid(clau) {
  const padding = '='.repeat((4 - clau.length % 4) % 4);
  const base64 = (clau + padding).replace(/-/g, '+').replace(/_/g, '/');
  const bytes = atob(base64);
  return Uint8Array.from(bytes, caracter => caracter.charCodeAt(0));
}

botoNotificar.addEventListener('click', async () => {
  if (Notification.permission !== 'granted') {
    estat.textContent = 'Demana primer el permís per mostrar notificacions.';
    return;
  }
  try {
    await registreSW.showNotification('Notificació de prova', {
      body: 'Aquesta notificació s’ha creat localment des de la pàgina.',
      data: { url: './M16_notifications_push.html' }
    });
    estat.textContent = 'Notificació local enviada al sistema.';
  } catch (error) {
    mostrarError('la notificació local', error);
  }
});

botoPermetre.addEventListener('click', async () => {
  try {
    const permis = await Notification.requestPermission();
    estat.textContent = permis === 'granted'
      ? 'Permís concedit. Ja pots mostrar una notificació o subscriure’t a Push.'
      : 'No s’ha concedit el permís per mostrar notificacions.';
  } catch (error) {
    mostrarError('la sol·licitud de permís', error);
  }
});

botoSubscriure.addEventListener('click', async () => {
  const clau = campClauVapid.value.trim();
  if (!clau) {
    estat.textContent = 'Cal una clau pública VAPID per crear la subscripció.';
    return;
  }
  if (Notification.permission !== 'granted') {
    estat.textContent = 'Demana primer el permís abans de crear una subscripció Push.';
    return;
  }

  try {
    await registreSW.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: descodificarClauVapid(clau)
    });
    await actualitzarSubscripcio();
    estat.textContent = 'Subscripció Push creada. Configura un servidor per enviar-hi missatges.';
  } catch (error) {
    mostrarError('la subscripció Push', error);
  }
});

botoCancelSubscriure.addEventListener('click', async () => {
  try {
    const subscripcio = await registreSW.pushManager.getSubscription();
    if (subscripcio) await subscripcio.unsubscribe();
    await actualitzarSubscripcio();
    estat.textContent = 'Subscripció Push cancel·lada.';
  } catch (error) {
    mostrarError('la cancel·lació de la subscripció', error);
  }
});

async function iniciar() {
  if (!window.isSecureContext) {
    estat.textContent = 'Aquesta API necessita HTTPS o localhost.';
    return;
  }
  if (!('serviceWorker' in navigator) || !('Notification' in window)) {
    estat.textContent = 'Aquest navegador no suporta Service Workers o Notifications.';
    return;
  }

  botoPermetre.disabled = false;
  botoNotificar.disabled = false;
  try {
    registreSW = await navigator.serviceWorker.register('./M09_service-worker.js');
    registreSW = await navigator.serviceWorker.ready;
    if (!('pushManager' in registreSW)) {
      estat.textContent = 'Aquest navegador no suporta Push API.';
      return;
    }
    await actualitzarSubscripcio();
    estat.textContent = 'Service Worker preparat. Pots mostrar una notificació local o subscriure’t a Push.';
  } catch (error) {
    botoNotificar.disabled = true;
    mostrarError('el registre del Service Worker', error);
  }
}

iniciar();
