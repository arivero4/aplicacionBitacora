/**
 * CAPA DE DATOS
 * Gestiona el almacenamiento en array dinamico en memoria de las revisiones
 * de evidencias realizadas por los Tutores Academicos.
 */

class Revision {
  constructor(id, evidenciaId, evidenciaNombre, tutor, comentario, estado, fecha) {
    this.id = id;
    this.evidenciaId = evidenciaId;
    this.evidenciaNombre = evidenciaNombre;
    this.tutor = tutor;
    this.comentario = comentario;
    this.estado = estado;
    this.fecha = fecha;
  }
}

class RevisionRepositorio {
  constructor() {
    this._revisiones = [];
    this._contadorId = 1;
  }

  generarId() {
    return this._contadorId++;
  }

  agregar(revision) {
    this._revisiones.push(revision);
  }

  obtenerTodas() {
    return [...this._revisiones];
  }

  obtenerPorEvidenciaId(evidenciaId) {
    return this._revisiones.filter(r => r.evidenciaId === evidenciaId);
  }
}
