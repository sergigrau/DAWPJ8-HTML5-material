async function iniciar() {
  const estat = document.getElementById('estat');
  if (!window.google?.maps?.importLibrary) {
    estat.textContent = 'Carrega Google Maps JavaScript API amb una clau vàlida abans d’iniciar aquest exemple.';
    return;
  }
  if (!navigator.geolocation) {
    estat.textContent = 'Aquest navegador no suporta la geolocalització.';
    return;
  }

  try {
    const [{ Map }, { AdvancedMarkerElement }, { Geocoder }] = await Promise.all([
      google.maps.importLibrary('maps'),
      google.maps.importLibrary('marker'),
      google.maps.importLibrary('geocoding')
    ]);

    navigator.geolocation.getCurrentPosition(async position => {
      const location = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      const map = new Map(document.getElementById('mapa'), {
        center: location,
        zoom: 15,
        mapId: 'DEMO_MAP_ID'
      });
      new AdvancedMarkerElement({ map, position: location, title: 'La teva ubicació' });
      estat.textContent = 'Ubicació trobada.';

      try {
        const { results } = await new Geocoder().geocode({ location });
        if (results[0]) estat.textContent = results[0].formatted_address;
      } catch (error) {
        estat.textContent = `No s’ha pogut obtenir l’adreça: ${error.message}`;
      }
    }, error => {
      estat.textContent = `No s’ha pogut obtenir la ubicació: ${error.message}`;
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  } catch (error) {
    estat.textContent = `No s’ha pogut inicialitzar Google Maps: ${error.message}`;
    console.error('Error inicialitzant Google Maps:', error);
  }
}

window.addEventListener('load', iniciar, { once: true });
