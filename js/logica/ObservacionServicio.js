/**
 * CAPA DE LOGICA DE NEGOCIO
 * Reglas de negocio para el registro de observaciones por parte de los
 * Asesores Pedagogicos. Cada observacion registrada genera de forma
 * automatica una NotificacionObservacion para el estudiante.
 */

class ObservacionServicio {
  constructor(repositorio, notificacionServicio) {
    this._repositorio = repositorio;
    this._notificacionServicio = notificacionServicio;
  }

  _fechaActual() {
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const anio = hoy.getFullYear();
    return `${dia}/${mes}/${anio}`;
  }

  _validar(asesor, alumno, mensaje) {
    if (!asesor || asesor.trim() === '') return 'El nombre del asesor es obligatorio.';
    if (!alumno || alumno.trim() === '') return 'El nombre del estudiante es obligatorio.';
    if (!mensaje || mensaje.trim() === '') return 'La observacion no puede estar vacia.';
    return null;
  }

  registrarObservacion(asesor, alumno, mensaje) {
    const error = this._validar(asesor, alumno, mensaje);
    if (error) return { exito: false, mensaje: error };

    const id = this._repositorio.generarId();
    const fecha = this._fechaActual();
    const observacion = new Observacion(id, asesor.trim(), alumno.trim(), mensaje.trim(), fecha);
    this._repositorio.agregar(observacion);

    this._notificacionServicio.crearNotificacionObservacion(
      `${asesor.trim()} registro una observacion para ${alumno.trim()}: "${mensaje.trim()}"`,
      asesor.trim(),
      fecha
    );

    return { exito: true, mensaje: 'Observacion registrada. Se notifico al estudiante.', observacion };
  }

  obtenerObservaciones() {
    return this._repositorio.obtenerTodas().sort((a, b) => b.id - a.id);
  }
}
