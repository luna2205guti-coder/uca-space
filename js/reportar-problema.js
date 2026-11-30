document.addEventListener('DOMContentLoaded', () => {
  // 1. Botón regresar -> detallesde-espacio.html
  const btnRegresar = document.getElementById('btn-regresar');
  if (btnRegresar) {
    btnRegresar.addEventListener('click', () => {
      window.location.href = 'detallesde-espacio.html';
    });
  }

  // 2. Adjuntar fotografía opcional
  const inputFoto = document.getElementById('input-foto');
  const cajaAdjuntar = document.getElementById('caja-adjuntar-foto');
  const textoAdjuntar = document.getElementById('texto-adjuntar-foto');
  const ayudaFoto = document.getElementById('ayuda-adjuntar-foto');

  let fotoAdjunta = false;

  if (cajaAdjuntar && inputFoto) {
    cajaAdjuntar.addEventListener('click', () => {
      inputFoto.click();
    });

    inputFoto.addEventListener('change', () => {
      const archivo = inputFoto.files && inputFoto.files[0];
      if (!archivo) return;
      fotoAdjunta = true;
      if (textoAdjuntar) textoAdjuntar.textContent = archivo.name;
      if (ayudaFoto) ayudaFoto.textContent = 'Imagen lista para enviar';
    });
  }

  // 3. Envío y validación del formulario -> detallesde-espacio.html
  const formReporte = document.getElementById('form-reporte');
  const selectEspacio = document.getElementById('select-espacio');
  const selectProblema = document.getElementById('select-problema');
  const textareaDesc = document.getElementById('textarea-descripcion');
  const mensajeError = document.getElementById('mensaje-error');
  const modalReporte = document.getElementById('modal-reporte');
  const modalTexto = document.getElementById('modal-reporte-texto');
  const btnCerrarModal = document.getElementById('btn-cerrar-modal');

  function irADetalle() {
    window.location.href = 'detallesde-espacio.html';
  }

  if (formReporte) {
    formReporte.addEventListener('submit', (e) => {
      e.preventDefault();
      if (mensajeError) mensajeError.textContent = '';

      if (!selectEspacio.value) {
        if (mensajeError) mensajeError.textContent = 'Selecciona un espacio relacionado.';
        selectEspacio.focus();
        return;
      }

      if (!selectProblema.value) {
        if (mensajeError) mensajeError.textContent = 'Selecciona un tipo de problema.';
        selectProblema.focus();
        return;
      }

      if (!textareaDesc.value.trim()) {
        if (mensajeError) mensajeError.textContent = 'Escribe una breve descripción del problema.';
        textareaDesc.focus();
        return;
      }

      const reportesGuardados = JSON.parse(localStorage.getItem('uca_space_reportes') || '[]');
      const textoEspacio = selectEspacio.options[selectEspacio.selectedIndex].text;

      reportesGuardados.unshift({
        id: Date.now(),
        espacio: textoEspacio,
        tipoProblema: selectProblema.value,
        descripcion: textareaDesc.value.trim(),
        tieneFoto: fotoAdjunta,
        fecha: new Date().toISOString()
      });
      localStorage.setItem('uca_space_reportes', JSON.stringify(reportesGuardados));

      if (modalTexto && modalReporte) {
        modalTexto.textContent = `Tu reporte sobre "${selectProblema.value}" en ${textoEspacio} fue registrado.`;
        modalReporte.classList.add('abierto');
        modalReporte.setAttribute('aria-hidden', 'false');
      } else {
        irADetalle();
      }
    });
  }

  if (btnCerrarModal) {
    btnCerrarModal.addEventListener('click', irADetalle);
  }

  if (modalReporte) {
    modalReporte.addEventListener('click', (e) => {
      if (e.target === modalReporte) irADetalle();
    });
  }

  // 4. Barra inferior
  document.querySelectorAll('.barra-inferior .nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const destino = btn.dataset.destino;
      if (!destino) return;
      window.location.href = destino;
    });
  });
});
