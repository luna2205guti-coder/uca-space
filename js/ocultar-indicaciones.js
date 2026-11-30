document.addEventListener('DOMContentLoaded', () => {
  const btnRegresar = document.getElementById('btn-regresar');
  const btnToggleIndicaciones = document.getElementById('btn-toggle-indicaciones');
  const panelIndicaciones = document.getElementById('panel-indicaciones');

  // Navegación hacia atrás o hacia el mapa del campus
  if (btnRegresar) {
    btnRegresar.addEventListener('click', () => { window.location.href = 'detallesde-espacio.html'; return;
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = 'mapa.html';
      }
    });
  }

  // Mostrar / ocultar las indicaciones paso a paso
  if (btnToggleIndicaciones && panelIndicaciones) {
    btnToggleIndicaciones.addEventListener('click', () => {
      const estanVisibles = btnToggleIndicaciones.getAttribute('aria-expanded') === 'true';
      btnToggleIndicaciones.setAttribute('aria-expanded', String(!estanVisibles));
      panelIndicaciones.classList.toggle('oculto', estanVisibles);
      btnToggleIndicaciones.textContent = estanVisibles
        ? 'Mostrar indicaciones'
        : 'Ocultar indicaciones';
    });
  }
});