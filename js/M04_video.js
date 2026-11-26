document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('media');
  const timeline = document.getElementById('timeline');
  const estat = document.getElementById('estatVideo');
  const context = timeline.getContext('2d');
  if (!context) {
    estat.textContent = 'Aquest navegador no suporta Canvas 2D.';
    return;
  }
  const ampladaMiniatura = 100;
  const alcadaMiniatura = 75;
  const columnes = timeline.width / ampladaMiniatura;
  const files = timeline.height / alcadaMiniatura;
  const miniatures = [];
  let darrerInterval = -1;

  function dibuixarMiniatures() {
    context.clearRect(0, 0, timeline.width, timeline.height);
    miniatures.forEach((temps, index) => {
      const x = (index % columnes) * ampladaMiniatura;
      const y = Math.floor(index / columnes) * alcadaMiniatura;
      context.drawImage(video, x, y, ampladaMiniatura, alcadaMiniatura);
      context.fillStyle = 'rgba(0, 0, 0, 0.7)';
      context.fillRect(x, y + alcadaMiniatura - 18, ampladaMiniatura, 18);
      context.fillStyle = '#fff';
      context.font = '12px sans-serif';
      context.fillText(`${Math.floor(temps)} s`, x + 5, y + alcadaMiniatura - 5);
    });
  }

  function capturarMiniatura() {
    if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !video.videoWidth) return;
    const interval = Math.floor(video.currentTime / 5);
    if (interval === darrerInterval) return;
    darrerInterval = interval;
    miniatures.push(video.currentTime);
    if (miniatures.length > columnes * files) miniatures.shift();
    dibuixarMiniatures();
  }

  video.addEventListener('loadeddata', capturarMiniatura);
  video.addEventListener('timeupdate', capturarMiniatura);
  video.addEventListener('error', () => {
    estat.textContent = 'No s’ha pogut carregar el vídeo.';
  });

  timeline.addEventListener('click', event => {
    const bounds = timeline.getBoundingClientRect();
    const x = Math.floor((event.clientX - bounds.left) * timeline.width / bounds.width);
    const y = Math.floor((event.clientY - bounds.top) * timeline.height / bounds.height);
    const column = Math.floor(x / ampladaMiniatura);
    const row = Math.floor(y / alcadaMiniatura);
    const index = row * columnes + column;
    if (index < miniatures.length) video.currentTime = miniatures[index];
  });
});
