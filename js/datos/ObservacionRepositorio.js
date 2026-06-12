/**
 * CAPA DE DATOS
 * Gestiona el almacenamiento en array dinamico en memoria de las observaciones
 * registradas por los Asesores Pedagogicos.
 */

class Observacion {
  constructor(id, asesor, alumno, mensaje, fecha) {
    this.id = id;
    this.asesor = asesor;
    this.alumno = alumno;
    this.mensaje = mensaje;
    this.fecha = fecha;
  }
}

class ObservacionRepositorio {
  constructor() {
    this._observaciones = [];
    this._contadorId = 1;
  }

  generarId() {
    return this._contadorId++;
  }

  agregar(observacion) {
    this._observaciones.push(observacion);
  }

  obtenerTodas() {
    return [...this._observaciones];
  }
}
