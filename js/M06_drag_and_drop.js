/*
 * programa que mostra com es pot treballar amb l'API D&D
 * es un programa que permet jugar al 3 en ratlla
 * @author sergi.grau@fje.edu
 * @version 3.0
 * date 26.11.2026
 * format del document UTF-8
 *
 * CHANGELOG
 * 25.12.2016
 * - programa que mostra com es pot treballar amb l'API D&D
  * 23.01.2026 actualització codi bones pràctiques
 * NOTES
 * ORIGEN
 * Desenvolupament en entorn client. Escola del clot
 */
 window.onload = function () {

     const tds = document.querySelectorAll('td');
     [].forEach.call(tds, function (item) {
         item.addEventListener('dragover', gestionarSobreDrag, false);
         item.addEventListener('drop', gestionarDrop, false);

     });

     const imatges = document.querySelectorAll('img');
     [].forEach.call(imatges, function (item) {
         item.addEventListener('dragstart', gestionarIniciDrag, false);
     });

     function gestionarSobreDrag(ev) {
         ev.preventDefault();
     }

     function gestionarIniciDrag(ev) {
         ev.dataTransfer.setData('text/plain', ev.target.id);
     }

     function gestionarDrop(ev) {
         ev.preventDefault();
         const imatgeId = ev.dataTransfer.getData('text/plain');
         const imatgeOriginal = document.getElementById(imatgeId);
         if (imatgeOriginal && ev.currentTarget.childElementCount === 0) {
             const imatge = imatgeOriginal.cloneNode(true);
             imatge.removeAttribute('id');
             imatge.draggable = false;
             ev.currentTarget.appendChild(imatge);
         }

     }

 };
