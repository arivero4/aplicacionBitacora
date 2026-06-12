/**
 * CAPA DE DATOS
 * Gestiona el almacenamiento en array dinamico en memoria (sin cache ni almacenamiento persistente).
 * Las notificaciones almacenadas son instancias de Notificacion o de sus subclases (ver Notificacion.js).
 */

class NotificacionRepositorio {
  constructor() {
    this._notificaciones = [];
    this._contadorId = 1;
  }

  generarId() {
    return this._contadorId++;
  }

  agregar(notificacion) {
    this._notificaciones.push(notificacion);
  }

  obtenerTodas() {
    return [...this._notificaciones];
  }

  obtenerPorId(id) {
    return this._notificaciones.find(n => n.id === id) || null;
  }

  marcarComoLeida(id, leida) {
    const notificacion = this.obtenerPorId(id);
    if (!notificacion) return false;
    notificacion.leida = leida;
    return true;
  }

  contarNoLeidas() {
    return this._notificaciones.filter(n => !n.leida).length;
  }
}
