/**
 * CAPA DE PRESENTACION
 * Modulo Tutores Academicos > Revisar Evidencias.
 */

class RevisarEvidenciasUI {
  constructor(revisionServicio, evidenciaServicio) {
    this._revisionServicio = revisionServicio;
    this._evidenciaServicio = evidenciaServicio;
    this._evidenciaSeleccionada = null;
  }

  inicializar() {
    const menuItem = document.getElementById('menu-revisar');
    if (menuItem) menuItem.addEventListener('click', () => this._mostrarPanel());

    document.getElementById('btn-registrar-revision').addEventListener('click', () => this._registrar());

    this._renderizarHistorial();
  }

  _mostrarPanel() {
    Navegacion.mostrarPanel('panel-revisar');
    this._renderizarTablaEvidencias();
    this._renderizarHistorial();
  }

  _renderizarTablaEvidencias() {
    const tbody = document.getElementById('rev-tabla-evidencias-body');
    tbody.innerHTML = '';
    const evidencias = this._evidenciaServicio.obtenerEvidencias();

    if (evidencias.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="sin-datos">Sin evidencias registradas</td></tr>';
      return;
    }

    evidencias.forEach(ev => {
      const fila = document.createElement('tr');
      fila.dataset.id = ev.id;
      fila.innerHTML = `
        <td>${ev.id}</td>
        <td>${this._escapar(ev.nombre)}</td>
        <td>${this._escapar(ev.tipo)}</td>
        <td>${ev.fechaCarga}</td>
        <td>${this._escapar(ev.archivo) || '-'}</td>
      `;
      fila.addEventListener('click', () => this._seleccionarEvidencia(ev));
      tbody.appendChild(fila);
    });

    if (this._evidenciaSeleccionada !== null) {
      document.querySelectorAll('#rev-tabla-evidencias-body tr').forEach(fila => {
        fila.classList.toggle('seleccionada', parseInt(fila.dataset.id) === this._evidenciaSeleccionada);
      });
    }
  }

  _seleccionarEvidencia(evidencia) {
    this._evidenciaSeleccionada = evidencia.id;
    document.getElementById('rev-evidencia').value = `#${evidencia.id} - ${evidencia.nombre}`;

    document.querySelectorAll('#rev-tabla-evidencias-body tr').forEach(fila => {
      fila.classList.toggle('seleccionada', parseInt(fila.dataset.id) === evidencia.id);
    });
  }

  _registrar() {
    const tutor = document.getElementById('rev-tutor').value;
    const estado = document.getElementById('rev-estado').value;
    const comentario = document.getElementById('rev-comentario').value;

    const resultado = this._revisionServicio.registrarRevision(this._evidenciaSeleccionada, tutor, comentario, estado);
    this._mostrarMensaje(resultado.mensaje, resultado.exito);

    if (resultado.exito) {
      document.getElementById('rev-comentario').value = '';
      document.getElementById('rev-estado').selectedIndex = 0;
      this._renderizarHistorial();
    }
  }

  _renderizarHistorial() {
    const tbody = document.getElementById('rev-tabla-body');
    tbody.innerHTML = '';
    const revisiones = this._revisionServicio.obtenerRevisiones();

    if (revisiones.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="sin-datos">Sin registros</td></tr>';
      return;
    }

    revisiones.forEach(r => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${r.id}</td>
        <td>${r.fecha}</td>
        <td>${this._escapar(r.evidenciaNombre)}</td>
        <td>${this._escapar(r.tutor)}</td>
        <td>${this._escapar(r.estado)}</td>
        <td>${this._escapar(r.comentario)}</td>
      `;
      tbody.appendChild(fila);
    });
  }

  _mostrarMensaje(texto, exito) {
    const el = document.getElementById('rev-msg-estado');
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
