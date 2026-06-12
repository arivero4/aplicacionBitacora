/**
 * CAPA DE PRESENTACION
 * Modulo Asesores Pedagogicos > Observaciones.
 */

class ObservacionesUI {
  constructor(servicio) {
    this._servicio = servicio;
  }

  inicializar() {
    const menuItem = document.getElementById('menu-observaciones');
    if (menuItem) menuItem.addEventListener('click', () => this._mostrarPanel());

    document.getElementById('btn-registrar-observacion').addEventListener('click', () => this._registrar());

    this._renderizarTabla();
  }

  _mostrarPanel() {
    Navegacion.mostrarPanel('panel-observaciones');
    this._renderizarTabla();
  }

  _registrar() {
    const asesor = document.getElementById('obs-asesor').value;
    const alumno = document.getElementById('obs-alumno').value;
    const mensaje = document.getElementById('obs-mensaje').value;

    const resultado = this._servicio.registrarObservacion(asesor, alumno, mensaje);
    this._mostrarMensaje(resultado.mensaje, resultado.exito);

    if (resultado.exito) {
      document.getElementById('obs-mensaje').value = '';
      this._renderizarTabla();
    }
  }

  _renderizarTabla() {
    const tbody = document.getElementById('obs-tabla-body');
    tbody.innerHTML = '';
    const observaciones = this._servicio.obtenerObservaciones();

    if (observaciones.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="sin-datos">Sin registros</td></tr>';
      return;
    }

    observaciones.forEach(o => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${o.id}</td>
        <td>${o.fecha}</td>
        <td>${this._escapar(o.asesor)}</td>
        <td>${this._escapar(o.alumno)}</td>
        <td>${this._escapar(o.mensaje)}</td>
      `;
      tbody.appendChild(fila);
    });
  }

  _mostrarMensaje(texto, exito) {
    const el = document.getElementById('obs-msg-estado');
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
