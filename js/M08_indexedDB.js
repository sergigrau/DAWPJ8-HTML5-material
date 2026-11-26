const DB_NAME = 'DAW2';
const DB_VERSION = 22;

document.addEventListener('DOMContentLoaded', () => {
    const nom = document.getElementById('nom');
    const nota = document.getElementById('nota');
    const taula = document.getElementById('taula');
    const estat = document.getElementById('estat');
    let db;

    function mostrarMissatge(missatge) {
        estat.textContent = missatge;
    }

    function crearFila(alumne) {
        const fila = taula.insertRow();
        fila.insertCell().textContent = alumne.nom;
        fila.insertCell().textContent = alumne.nota;
    }

    function mostrarAlumnes() {
        const transaccio = db.transaction('alumnes', 'readonly');
        const peticio = transaccio.objectStore('alumnes').getAll();
        peticio.addEventListener('success', () => {
            taula.replaceChildren();
            peticio.result.forEach(crearFila);
        });
        peticio.addEventListener('error', () => {
            mostrarMissatge(`No s’han pogut llegir les dades: ${peticio.error.message}`);
        });
    }

    function executarTransaccio(operacio) {
        try {
            const transaccio = db.transaction('alumnes', 'readwrite');
            operacio(transaccio.objectStore('alumnes'));
            transaccio.addEventListener('complete', () => {
                mostrarMissatge('Canvis desats.');
                mostrarAlumnes();
            }, { once: true });
            transaccio.addEventListener('error', () => {
                mostrarMissatge(`No s’han pogut desar els canvis: ${transaccio.error?.message || 'error desconegut'}`);
            }, { once: true });
            transaccio.addEventListener('abort', () => {
                mostrarMissatge('La transacció s’ha cancel·lat.');
            }, { once: true });
        } catch (error) {
            mostrarMissatge(`No s’ha pogut accedir a IndexedDB: ${error.message}`);
            console.error('Error d’IndexedDB:', error);
        }
    }

    document.getElementById('desar').addEventListener('click', () => {
        const nomAlumne = nom.value.trim();
        if (!nomAlumne || nota.value === '' || !Number.isFinite(Number(nota.value))) {
            mostrarMissatge('Introdueix un nom i una nota vàlida.');
            return;
        }
        executarTransaccio(store => {
            store.put({ nom: nomAlumne, nota: Number(nota.value) });
        });
    });

    document.getElementById('esborrar').addEventListener('click', () => {
        const nomAlumne = nom.value.trim();
        if (!nomAlumne) {
            mostrarMissatge('Introdueix el nom que vols esborrar.');
            return;
        }
        executarTransaccio(store => store.delete(nomAlumne));
    });

    document.getElementById('netejar').addEventListener('click', () => {
        executarTransaccio(store => store.clear());
    });

    if (!('indexedDB' in window)) {
        mostrarMissatge('Aquest navegador no suporta IndexedDB.');
        return;
    }

    const peticioObertura = indexedDB.open(DB_NAME, DB_VERSION);
    peticioObertura.addEventListener('upgradeneeded', event => {
        const baseDades = event.target.result;
        if (!baseDades.objectStoreNames.contains('alumnes')) {
            baseDades.createObjectStore('alumnes', { keyPath: 'nom' });
        }
    });
    peticioObertura.addEventListener('error', () => {
        mostrarMissatge(`No s’ha pogut obrir IndexedDB: ${peticioObertura.error?.message || 'error desconegut'}`);
    });
    peticioObertura.addEventListener('success', () => {
        db = peticioObertura.result;
        db.addEventListener('versionchange', () => db.close());
        mostrarAlumnes();
    });
});
