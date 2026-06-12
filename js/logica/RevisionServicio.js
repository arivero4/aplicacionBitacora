/**
 * CAPA DE LOGICA DE NEGOCIO
 * Reglas de negocio para la revision de evidencias por parte de los
 * Tutores Academicos. Depende de EvidenciaServicio para validar la evidencia
 * seleccionada y de NotificacionServicio para avisar al estudiante del resultado.
 */

class RevisionServicio {
  constructor(repositorio, evidenciaServicio, notificacionServicio) {
    this._repositorio = repositorio;
    this._evidenciaServicio = evidenciaServicio;
    this._notificacionServicio = notificacionServicio;
  }

  _fechaActual() {
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const anio = hoy.getFullYear();
    return `${dia}/${mes}/${anio}`;
  }

  _validar(evidenciaId, tutor, comentario, estado) {
    if (!evidenciaId) return 'Debe seleccionar una evidencia de la tabla.';
    if (!tutor || tutor.trim() === '') return 'El nombre del tutor es obligatorio.';
    if (!estado || estado.trim() === '') return 'Debe seleccionar un estado para la revision.';
    if (!comentario || comentario.trim() === '') return 'El comentario es obligatorio.';
    return null;
  }

  registrarRevision(evidenciaId, tutor, comentario, estado) {
    const error = this._validar(evidenciaId, tutor, comentario, estado);
    if (error) return { exito: false, mensaje: error };

    const evidencia = this._evidenciaServicio.obtenerPorId(evidenciaId);
    if (!evidencia) return { exito: false, mensaje: 'La evidencia seleccionada ya no existe.' };

    const id = this._repositorio.generarId();
    const fecha = this._fechaActual();
    const revision = new Revision(id, evidencia.id, evidencia.nombre, tutor.trim(), comentario.trim(), estado, fecha);
    this._repositorio.agregar(revision);

    this._notificacionServicio.crearNotificacionRevision(
      `${tutor.trim()} reviso tu evidencia "${evidencia.nombre}": ${estado}. Comentario: "${comentario.trim()}"`,
      evidencia.nombre,
      estado,
      fecha
    );

    return { exito: true, mensaje: 'Revision registrada. Se notifico al estudiante.', revision };
  }

  obtenerRevisiones() {
    return this._repositorio.obtenerTodas().sort((a, b) => b.id - a.id);
  }

  obtenerRevisionesPorEvidencia(evidenciaId) {
    return this._repositorio.obtenerPorEvidenciaId(evidenciaId);
  }
}
