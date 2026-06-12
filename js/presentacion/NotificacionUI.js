/**
 * CAPA DE PRESENTACION
 * Gestiona la interfaz de usuario del modulo de notificaciones del estudiante.
 */

class NotificacionUI {
  constructor(servicio) {
    this._servicio = servicio;
  }

  inicializar() {
    const menuItem = document.getElementById('menu-notificaciones');
    if (menuItem) menuItem.addEventListener('click', () => this._mostrarPanel());

    document.getElementById('btn-marcar-todas').addEventListener('click', () => this._marcarTodas());

    this._renderizar();
  }

  _mostrarPanel() {
    Navegacion.mostrarPanel('panel-notificaciones');
    this._renderizar();
  }

  _marcarTodas() {
    this._servicio.marcarTodasComoLeidas();
    this._renderizar();
  }

  _alternarLeida(id, leidaActual) {
    if (leidaActual) {
      this._servicio.marcarComoNoLeida(id);
    } else {
      this._servicio.marcarComoLeida(id);
    }
    this._renderizar();
  }

  _renderizar() {
    const lista = document.getElementById('lista-notificaciones');
    lista.innerHTML = '';

    const notificaciones = this._servicio.obtenerNotificaciones();

    if (notificaciones.length === 0) {
      lista.innerHTML = '<div class="sin-datos">No tiene notificaciones</div>';
    } else {
      notificaciones.forEach(n => {
        const item = document.createElement('div');
        item.className = 'notificacion ' + (n.leida ? 'leida' : 'no-leida');
        item.innerHTML = `
          <div class="notificacion-info">
            <span class="notificacion-fecha">${n.fecha}</span>
            <span class="notificacion-etiqueta ${n.obtenerClaseCss()}">${this._escapar(n.obtenerEtiqueta())}</span>
            <span class="notificacion-mensaje">${this._escapar(n.mensaje)}</span>
          </div>
          <button class="btn-marcar" data-id="${n.id}">
            ${n.leida ? 'Marcar como no leida' : 'Marcar como leida'}
          </button>
        `;
        item.querySelector('.btn-marcar').addEventListener('click', () => this._alternarLeida(n.id, n.leida));
        lista.appendChild(item);
      });
    }

    this._actualizarContador();
  }

  _actualizarContador() {
    const noLeidas = this._servicio.contarNoLeidas();

    const contador = document.getElementById('notif-contador');
    contador.textContent = noLeidas > 0 ? `${noLeidas} sin leer` : 'Todo al dia';
    contador.className = 'msg-estado ' + (noLeidas > 0 ? 'error' : 'exito');

    const badge = document.getElementById('badge-notif');
    if (noLeidas > 0) {
      badge.textContent = noLeidas;
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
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
