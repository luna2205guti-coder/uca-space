document.addEventListener('DOMContentLoaded', () => {
  const imgEspacio = document.getElementById('img-espacio-campus');
  const btnIniciarRuta = document.getElementById('btn-iniciar-ruta');

  // Respaldo automático de rutas por si la imagen está en otra carpeta
  if (imgEspacio) {
    imgEspacio.addEventListener('error', () => {
      const fallbacks = JSON.parse(imgEspacio.dataset.fallbacks || '[]');
      const indiceActual = Number(imgEspacio.dataset.idx || 0);

      if (indiceActual < fallbacks.length) {
        imgEspacio.dataset.idx = String(indiceActual + 1);
        imgEspacio.src = fallbacks[indiceActual];
      }
    });
  }

  // Redirección al hacer clic en el botón de flecha
  if (btnIniciarRuta) {
    btnIniciarRuta.addEventListener('click', () => {
      sessionStorage.setItem('origenNavegacion', 'rutadelcampus.html');
      window.location.href = 'como-llegar.html';
    });
  }
});