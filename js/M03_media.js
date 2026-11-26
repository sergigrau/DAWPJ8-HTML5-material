document.addEventListener('DOMContentLoaded', () => {
  const media = document.getElementById('media');
  const botoEstat = document.getElementById('estat');
  const temps = document.getElementById('temps');
  const mediaError = document.getElementById('mediaError');

  if (!media || !botoEstat || !temps || !mediaError) return;

  const formatarTemps = segons => {
    if (!Number.isFinite(segons)) return '0:00';
    const minuts = Math.floor(segons / 60);
    const segonsRestants = Math.floor(segons % 60).toString().padStart(2, '0');
    return `${minuts}:${segonsRestants}`;
  };

  const actualitzarEstat = () => {
    botoEstat.textContent = media.paused ? 'Reproducció' : 'Pausa';
  };

  botoEstat.addEventListener('click', async () => {
    if (media.paused) {
      try {
        await media.play();
      } catch (error) {
        mediaError.textContent = `No s’ha pogut reproduir el fitxer multimèdia: ${error.message}`;
        console.error('No s’ha pogut reproduir el fitxer multimèdia:', error);
      }
    } else {
      media.pause();
    }
    actualitzarEstat();
  });

  document.getElementById('inici')?.addEventListener('click', () => {
    media.currentTime = 0;
  });

  document.getElementById('final')?.addEventListener('click', () => {
    if (Number.isFinite(media.duration)) media.currentTime = media.duration;
  });

  media.addEventListener('timeupdate', () => {
    temps.textContent = formatarTemps(media.currentTime);
  });
  media.addEventListener('play', actualitzarEstat);
  media.addEventListener('pause', actualitzarEstat);
  media.addEventListener('ended', actualitzarEstat);
  media.addEventListener('error', () => {
    mediaError.textContent = 'No s’ha pogut carregar el fitxer multimèdia.';
  });
});
