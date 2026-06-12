/**
 * CAPA DE DATOS
 * Gestiona el almacenamiento en array dinamico en memoria de las preguntas
 * publicadas por los Tutores Academicos.
 */

class Pregunta {
  constructor(id, asignatura, enunciado, fechaLimite, tutor, fecha) {
    this.id = id;
    this.asignatura = asignatura;
    this.enunciado = enunciado;
    this.fechaLimite = fechaLimite;
    this.tutor = tutor;
    this.fecha = fecha;
  }
}

class PreguntaRepositorio {
  constructor() {
    this._preguntas = [];
    this._contadorId = 1;
  }

  generarId() {
    return this._contadorId++;
  }

  agregar(pregunta) {
    this._preguntas.push(pregunta);
  }

  obtenerTodas() {
    return [...this._preguntas];
  }
}
