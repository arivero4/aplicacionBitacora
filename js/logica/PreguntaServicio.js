/**
 * CAPA DE LOGICA DE NEGOCIO
 * Reglas de negocio para la publicacion de preguntas por parte de los
 * Tutores Academicos. Cada pregunta publicada genera de forma automatica
 * una NotificacionPendiente para el estudiante.
 */

class PreguntaServicio {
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

  _validar(asignatura, enunciado, fechaLimite, tutor) {
    if (!asignatura || asignatura.trim() === '') return 'La asignatura es obligatoria.';
    if (!enunciado || enunciado.trim() === '') return 'El enunciado de la pregunta es obligatorio.';
    if (!fechaLimite || fechaLimite.trim() === '') return 'Debe indicar la fecha limite.';
    if (!tutor || tutor.trim() === '') return 'El nombre del tutor es obligatorio.';
    return null;
  }

  publicarPregunta(asignatura, enunciado, fechaLimite, tutor) {
    const error = this._validar(asignatura, enunciado, fechaLimite, tutor);
    if (error) return { exito: false, mensaje: error };

    const id = this._repositorio.generarId();
    const fecha = this._fechaActual();
    const pregunta = new Pregunta(id, asignatura.trim(), enunciado.trim(), fechaLimite, tutor.trim(), fecha);
    this._repositorio.agregar(pregunta);

    this._notificacionServicio.crearNotificacionPendiente(
      `Nueva pregunta de "${asignatura.trim()}" publicada por ${tutor.trim()}. Fecha limite: ${fechaLimite}.`,
      asignatura.trim(),
      fecha
    );

    return { exito: true, mensaje: 'Pregunta publicada. Se notifico al estudiante.', pregunta };
  }

  obtenerPreguntas() {
    return this._repositorio.obtenerTodas().sort((a, b) => b.id - a.id);
  }
}
