# DAWPJ8 - Material HTML5

Exemples i petites demostracions d'APIs i tècniques d'HTML5.

Consulta la [wiki del projecte](https://github.com/sergigrau/DAWPJ8-HTML5-material/wiki) per veure els objectius, els fitxers i les instruccions de cada exercici.

Serveix el repositori per HTTP i obre els fitxers HTML en un navegador. Els
mòduls ES i els Web Workers requereixen servir els fitxers per HTTP(S); els
Service Workers i la geolocalització requereixen un context segur, com ara
HTTPS o `localhost`. Per exemple:

```sh
python3 -m http.server 8000
```

Després, visita `http://localhost:8000/`. L'exemple d'SSE té el seu propi
servidor Node.js:

```sh
node M11_servidorSSEPrimitiva.js
```

Escolta al port 8888 per defecte, o al valor de `PORT` si s'ha definit.

Fitxers i descripció breu:

- [M01_semantic.html](M01_semantic.html) — Elements semàntics HTML5 i estructura bàsica d'una pàgina.
- [M02_canvas_basic.html](M02_canvas_basic.html) — Dibuix bàsic amb Canvas: arbres, gradients i patrons.
- [M02_canvas_ampliat.html](M02_canvas_ampliat.html) — Exemple ampliat de Canvas amb diversos objectes i textures.
- [M02_canvas_animacio.html](M02_canvas_animacio.html) — Animació amb Canvas i `requestAnimationFrame`: sol, terra i lluna.
- [M03_audio.html](M03_audio.html) — Controls de reproducció d'àudio i visualització del temps.
- [M04_video.html](M04_video.html) — Controls de vídeo, visualització del temps i línia de miniatures interactiva amb Canvas.
- [M05_geolocalitzacio.html](M05_geolocalitzacio.html) — Geolocalització amb OpenLayers 10.11.0 i OpenStreetMap.
- [M06_drag_and_drop.html](M06_drag_and_drop.html) — Arrossegar i deixar anar imatges sobre un tauler.
- [M07_webstorage.html](M07_webstorage.html) — Exemple de `localStorage` per desar i mostrar parelles clau-valor.
- [M08_indexedDB.html](M08_indexedDB.html) — Gestió d'alumnes amb un magatzem IndexedDB.
- [M09_ServiceWorker.html](M09_ServiceWorker.html) — Registre d'un Service Worker i memòria cau per treballar sense connexió. AppCache s'ha eliminat dels navegadors moderns.
- [M10_webworkers.html](M10_webworkers.html) — Processament d'una imatge en segon pla amb Web Workers.
- [M11_server_sent_events.html](M11_server_sent_events.html) — Exemple de Server-Sent Events (SSE) que escolta el punt d'accés `/events`.
- [M12_moduls.html](M12_moduls.html) — Importació i ús de mòduls ES.
- [M13_Firebase.html](M13_Firebase.html) — Gestió de documents amb Firebase Firestore i l'SDK modular de JavaScript 13.4.0. Abans d'utilitzar-lo, afegeix la configuració web del teu projecte Firebase a `js/M13_firebase.js`.
- [M14_history.html](M14_history.html) — Navegació amb History API, `pushState` i `replaceState`.
- [M15_file_api.html](M15_file_api.html) — Selecció, arrossegament, previsualització, lectura i descàrrega de fitxers amb File API.
- [M16_notifications_push.html](M16_notifications_push.html) — Notificacions locals, subscripcions Push i gestió de missatges al Service Worker.
- [M17_file_system_access.html](M17_file_system_access.html) — Obertura, edició i desament de fitxers de text amb File System Access API.
- [M18_webaudio.html](M18_webaudio.html) — Oscil·lador, control de volum i visualització de la forma d'ona amb Web Audio API.

Les versions de l'SDK de Firebase i d'OpenLayers estan fixades. L'exemple de
Firebase requereix un projecte Firebase i regles d'accés a Firestore; el de
geolocalització necessita el permís de l'usuari i un context segur.

Els exercicis de Notifications/Push i File System Access requereixen HTTPS o
`localhost` i un navegador compatible. Per enviar missatges a les subscripcions
Push cal un servidor amb la clau privada VAPID corresponent; la demostració no
mostra el punt d'accés de la subscripció. Per fer una prova local, les eines de
desenvolupament de Chromium poden enviar un esdeveniment Push de prova al
Service Worker registrat.

