/**
 * CAPA DE LOGICA DE NEGOCIO
 * Reglas de negocio para la gestion de notificaciones del estudiante.
 * Las notificaciones se generan como instancias de las subclases de Notificacion
 * (NotificacionObservacion, NotificacionRevision, NotificacionPendiente) segun el
 * modulo que origina el aviso (vease js/datos/Notificacion.js).
 */

class NotificacionServicio {
  constructor(repositorio) {
    this._repositorio = repositorio;
    this._cargarDatosIniciales();
  }

  _fechaActual() {
    return this._restarDias(0);
  }

  _restarDias(dias) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() - dias);
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}/${mes}/${anio}`;
  }

  _cargarDatosIniciales() {
    this.crearNotificacionObservacion(
      'El Asesor Pedagogico registro una nueva observacion sobre tu desempeno.',
      'Asesor Pedagogico',
      this._restarDias(3)
    );
    this.crearNotificacionRevision(
      'El Tutor Academico reviso tu evidencia "Informe Final": Con observaciones.',
      'Informe Final',
      'Con observaciones',
      this._restarDias(2)
    );
    this.crearNotificacionPendiente(
      'Tienes una pregunta pendiente por responder en el modulo de Proyecto.',
      'Proyecto',
      this._restarDias(0)
    );
  }

  crearNotificacionObservacion(mensaje, asesor, fecha) {
    if (!mensaje || mensaje.trim() === '') {
      return { exito: false, mensaje: 'El mensaje de la notificacion es obligatorio.' };
    }
    const id = this._repositorio.generarId();
    const notificacion = new NotificacionObservacion(id, mensaje.trim(), fecha || this._fechaActual(), false, asesor);
    this._repositorio.agregar(notificacion);
    return { exito: true, notificacion };
  }

  crearNotificacionRevision(mensaje, evidenciaNombre, estado, fecha) {
    if (!mensaje || mensaje.trim() === '') {
      return { exito: false, mensaje: 'El mensaje de la notificacion es obligatorio.' };
    }
    const id = this._repositorio.generarId();
    const notificacion = new NotificacionRevision(id, mensaje.trim(), fecha || this._fechaActual(), false, evidenciaNombre, estado);
    this._repositorio.agregar(notificacion);
    return { exito: true, notificacion };
  }

  crearNotificacionPendiente(mensaje, asignatura, fecha) {
    if (!mensaje || mensaje.trim() === '') {
      return { exito: false, mensaje: 'El mensaje de la notificacion es obligatorio.' };
    }
    const id = this._repositorio.generarId();
    const notificacion = new NotificacionPendiente(id, mensaje.trim(), fecha || this._fechaActual(), false, asignatura);
    this._repositorio.agregar(notificacion);
    return { exito: true, notificacion };
  }

  obtenerNotificaciones() {
    return this._repositorio.obtenerTodas().sort((a, b) => b.id - a.id);
  }

  marcarComoLeida(id) {
    const ok = this._repositorio.marcarComoLeida(id, true);
    return { exito: ok, mensaje: ok ? 'Notificacion marcada como leida.' : 'No se pudo marcar la notificacion.' };
  }

  marcarComoNoLeida(id) {
    const ok = this._repositorio.marcarComoLeida(id, false);
    return { exito: ok, mensaje: ok ? 'Notificacion marcada como no leida.' : 'No se pudo marcar la notificacion.' };
  }

  marcarTodasComoLeidas() {
    this._repositorio.obtenerTodas().forEach(n => this._repositorio.marcarComoLeida(n.id, true));
    return { exito: true, mensaje: 'Todas las notificaciones fueron marcadas como leidas.' };
  }

  contarNoLeidas() {
    return this._repositorio.contarNoLeidas();
  }
}
