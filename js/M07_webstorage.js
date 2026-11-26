/*
 * programa que mostra com es pot treballar amb l'API webstorage
 * @author sergi.grau@fje.edu
 * @version 3.0
 * date 26.11.2026
 * format del document UTF-8
 *
 * CHANGELOG
 * 05.12.2016
 * - programa que mostra com es pot treballar amb l'API webstorage
  * 23.01.2026 actualització codi bones pràctiques
 * NOTES
 * ORIGEN
 * Desenvolupament en entorn client. Escola del clot
 */
document.addEventListener('DOMContentLoaded', () => {
    const taula = document.getElementById('taula');
    const nom = document.getElementById('nom');
    const nota = document.getElementById('nota');
    const estat = document.getElementById('estat');

    function mostrar() {
        taula.replaceChildren();
        for (let i = 0; i < localStorage.length; i++) {
            const clau = localStorage.key(i);
            const fila = taula.insertRow();
            fila.insertCell().textContent = clau;
            fila.insertCell().textContent = localStorage.getItem(clau);
        }
    }

    function executar(accio) {
        try {
            accio();
            mostrar();
            estat.textContent = '';
        } catch (error) {
            estat.textContent = `No s’ha pogut actualitzar l’emmagatzematge: ${error.message}`;
            console.error('Error de Web Storage:', error);
        }
    }

    document.getElementById('desar').addEventListener('click', () => {
        if (!nom.value.trim() || nota.value === '') {
            estat.textContent = 'Introdueix un nom i una nota.';
            return;
        }
        executar(() => localStorage.setItem(nom.value.trim(), nota.value));
    });
    document.getElementById('esborrar').addEventListener('click', () => executar(() => {
        localStorage.removeItem(nom.value.trim());
    }));
    document.getElementById('netejar').addEventListener('click', () => executar(() => {
        localStorage.clear();
    }));

    executar(() => {});
});
