/**
 * CAPA DE LOGICA DE NEGOCIO
 * Implementa las reglas de negocio, validaciones y coordinacion entre capas.
 */

class EvidenciaServicio {
  constructor(repositorio) {
    this._repositorio = repositorio;
  }

  _obtenerFechaActual() {
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const anio = hoy.getFullYear();
    return `${dia}/${mes}/${anio}`;
  }

  _validar(nombre, tipo, descripcion) {
    if (!nombre || nombre.trim() === '') {
      return 'El nombre de la evidencia es obligatorio.';
    }
    if (!tipo || tipo === '') {
      return 'Debe seleccionar un tipo de evidencia.';
    }
    if (!descripcion || descripcion.trim() === '') {
      return 'La descripcion es obligatoria.';
    }
    return null;
  }

  crearEvidencia(nombre, tipo, descripcion, archivo) {
    const error = this._validar(nombre, tipo, descripcion);
    if (error) return { exito: false, mensaje: error };

    if (this._repositorio.existeNombre(nombre)) {
      return { exito: false, mensaje: 'Ya existe una evidencia con ese nombre.' };
    }

    const id = this._repositorio.generarId();
    const fecha = this._obtenerFechaActual();
    const evidencia = new Evidencia(id, nombre.trim(), tipo, fecha, descripcion.trim(), archivo || '');
    this._repositorio.agregar(evidencia);
    return { exito: true, mensaje: 'Evidencia registrada correctamente.', evidencia };
  }

  obtenerEvidencias() {
    return this._repositorio.obtenerTodas();
  }

  obtenerPorId(id) {
    return this._repositorio.obtenerPorId(id);
  }

  modificarEvidencia(id, nombre, tipo, descripcion, archivo) {
    const error = this._validar(nombre, tipo, descripcion);
    if (error) return { exito: false, mensaje: error };

    const existente = this._repositorio.obtenerPorId(id);
    if (!existente) return { exito: false, mensaje: 'La evidencia no existe.' };

    if (this._repositorio.existeNombre(nombre, id)) {
      return { exito: false, mensaje: 'Ya existe una evidencia con ese nombre.' };
    }

    const archivoFinal = archivo || existente.archivo;
    const actualizado = this._repositorio.actualizar(id, {
      nombre: nombre.trim(),
      tipo,
      descripcion: descripcion.trim(),
      archivo: archivoFinal,
    });

    if (!actualizado) return { exito: false, mensaje: 'No se pudo modificar la evidencia.' };
    return { exito: true, mensaje: 'Evidencia modificada correctamente.' };
  }

  eliminarEvidencia(id) {
    const eliminado = this._repositorio.eliminar(id);
    if (!eliminado) return { exito: false, mensaje: 'No se pudo eliminar la evidencia.' };
    return { exito: true, mensaje: 'Evidencia eliminada correctamente.' };
  }

  obtenerFechaActual() {
    return this._obtenerFechaActual();
  }
}
