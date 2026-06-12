/**
 * CAPA DE DATOS
 * Gestiona el almacenamiento en array dinamico en memoria (sin cache ni almacenamiento persistente).
 */

class Evidencia {
  constructor(id, nombre, tipo, fechaCarga, descripcion, archivo) {
    this.id = id;
    this.nombre = nombre;
    this.tipo = tipo;
    this.fechaCarga = fechaCarga;
    this.descripcion = descripcion;
    this.archivo = archivo;
  }
}

class EvidenciaRepositorio {
  constructor() {
    this._evidencias = [];
    this._contadorId = 1;
  }

  generarId() {
    return this._contadorId++;
  }

  agregar(evidencia) {
    this._evidencias.push(evidencia);
  }

  obtenerTodas() {
    return [...this._evidencias];
  }

  obtenerPorId(id) {
    return this._evidencias.find(e => e.id === id) || null;
  }

  actualizar(id, datos) {
    const indice = this._evidencias.findIndex(e => e.id === id);
    if (indice === -1) return false;
    this._evidencias[indice] = { ...this._evidencias[indice], ...datos };
    return true;
  }

  eliminar(id) {
    const indice = this._evidencias.findIndex(e => e.id === id);
    if (indice === -1) return false;
    this._evidencias.splice(indice, 1);
    return true;
  }

  existeNombre(nombre, excluirId = null) {
    return this._evidencias.some(
      e => e.nombre.toLowerCase() === nombre.toLowerCase() && e.id !== excluirId
    );
  }
}
