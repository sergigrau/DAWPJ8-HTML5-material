import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  query,
  setDoc,
  where,
  writeBatch
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: '',
  authDomain: 'daw21-2f51e.firebaseapp.com',
  projectId: 'daw21-2f51e',
  storageBucket: '<completa amb el teu id>.appspot.com',
  messagingSenderId: '<completa amb el teu id>',
  appId: '<completa amb el teu id>'
};

const db = getFirestore(initializeApp(firebaseConfig));
const usuaris = collection(db, 'usuaris');
const taula = document.getElementById('taula');
const nom = document.getElementById('nom');
const nota = document.getElementById('nota');
const estat = document.getElementById('estat');

function mostrarError(accio, error) {
  estat.textContent = `Error en ${accio}: ${error.message}`;
  console.error(`Error en ${accio}:`, error);
}

function afegirFila(id, dades) {
  const fila = taula.insertRow();
  fila.insertCell().textContent = id;
  fila.insertCell().textContent = dades.nota;
}

async function mostrarDocuments(documentsPromise = getDocs(usuaris)) {
  try {
    const snapshot = await documentsPromise;
    taula.replaceChildren();
    snapshot.forEach(document => afegirFila(document.id, document.data()));
  } catch (error) {
    mostrarError('la lectura de documents', error);
  }
}

function validarEntrada() {
  const nomAlumne = nom.value.trim();
  const notaAlumne = Number(nota.value);
  if (!nomAlumne || nota.value === '' || !Number.isFinite(notaAlumne)) {
    estat.textContent = 'Introdueix un nom i una nota vàlida.';
    return null;
  }
  return { nom: nomAlumne, nota: notaAlumne };
}

document.getElementById('desar').addEventListener('click', async () => {
  const alumne = validarEntrada();
  if (!alumne) return;
  try {
    await setDoc(doc(usuaris, encodeURIComponent(alumne.nom)), alumne);
    estat.textContent = 'Document desat.';
    await mostrarDocuments();
  } catch (error) {
    mostrarError('el desament del document', error);
  }
});

document.getElementById('esborrar').addEventListener('click', async () => {
  const nomAlumne = nom.value.trim();
  if (!nomAlumne) {
    estat.textContent = 'Introdueix el nom que vols esborrar.';
    return;
  }
  try {
    await deleteDoc(doc(usuaris, encodeURIComponent(nomAlumne)));
    estat.textContent = 'Document esborrat.';
    await mostrarDocuments();
  } catch (error) {
    mostrarError('l’esborrament del document', error);
  }
});

document.getElementById('netejar').addEventListener('click', async () => {
  try {
    const snapshot = await getDocs(usuaris);
    for (let inici = 0; inici < snapshot.docs.length; inici += 500) {
      const batch = writeBatch(db);
      snapshot.docs.slice(inici, inici + 500).forEach(document => batch.delete(document.ref));
      await batch.commit();
    }
    estat.textContent = 'Col·lecció buidada.';
    await mostrarDocuments();
  } catch (error) {
    mostrarError('la neteja de la col·lecció', error);
  }
});

document.getElementById('filtrar').addEventListener('click', async () => {
  if (nota.value === '' || !Number.isFinite(Number(nota.value))) {
    estat.textContent = 'Introdueix una nota vàlida per filtrar.';
    return;
  }
  const consulta = query(usuaris, where('nota', '>', Number(nota.value)));
  await mostrarDocuments(getDocs(consulta));
});

mostrarDocuments();
