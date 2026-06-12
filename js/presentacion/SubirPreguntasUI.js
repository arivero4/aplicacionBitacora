/**
 * CAPA DE PRESENTACION
 * Modulo Tutores Academicos > Subir Preguntas.
 */

class SubirPreguntasUI {
  constructor(servicio) {
    this._servicio = servicio;
  }

  inicializar() {
    const menuItem = document.getElementById('menu-subir');
    if (menuItem) menuItem.addEventListener('click', () => this._mostrarPanel());

    document.getElementById('btn-publicar-pregunta').addEventListener('click', () => this._publicar());

    this._renderizarTabla();
  }

  _mostrarPanel() {
    Navegacion.mostrarPanel('panel-subir');
    this._renderizarTabla();
  }

  _publicar() {
    const asignatura = document.getElementById('preg-asignatura').value;
    const enunciado = document.getElementById('preg-enunciado').value;
    const fechaLimite = document.getElementById('preg-fecha-limite').value;
    const tutor = document.getElementById('preg-tutor').value;

    const resultado = this._servicio.publicarPregunta(asignatura, enunciado, fechaLimite, tutor);
    this._mostrarMensaje(resultado.mensaje, resultado.exito);

    if (resultado.exito) {
      document.getElementById('preg-enunciado').value = '';
      document.getElementById('preg-fecha-limite').value = '';
      this._renderizarTabla();
    }
  }

  _renderizarTabla() {
    const tbody = document.getElementById('preg-tabla-body');
    tbody.innerHTML = '';
    const preguntas = this._servicio.obtenerPreguntas();

    if (preguntas.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="sin-datos">Sin registros</td></tr>';
      return;
    }

    preguntas.forEach(p => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${p.id}</td>
        <td>${p.fecha}</td>
        <td>${this._escapar(p.asignatura)}</td>
        <td>${this._escapar(p.enunciado)}</td>
        <td>${this._formatearFecha(p.fechaLimite)}</td>
        <td>${this._escapar(p.tutor)}</td>
      `;
      tbody.appendChild(fila);
    });
  }

  _formatearFecha(fechaIso) {
    if (!fechaIso) return '-';
    const [anio, mes, dia] = fechaIso.split('-');
    return `${dia}/${mes}/${anio}`;
  }

  _mostrarMensaje(texto, exito) {
    const el = document.getElementById('preg-msg-estado');
    el.textContent = texto;
    el.className = 'msg-estado ' + (exito ? 'exito' : 'error');
  }

  _escapar(texto) {
    if (!texto) return '';
    return texto
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
