/**
 * CAPA DE LOGICA DE NEGOCIO
 * Construye el resumen estadistico del modulo Informes a partir de los
 * demas servicios (Evidencias, Revisiones, Observaciones, Preguntas,
 * Notificaciones). No mantiene datos propios: solo agrega los existentes.
 */

class InformeServicio {
  constructor(evidenciaServicio, revisionServicio, observacionServicio, preguntaServicio, notificacionServicio) {
    this._evidenciaServicio = evidenciaServicio;
    this._revisionServicio = revisionServicio;
    this._observacionServicio = observacionServicio;
    this._preguntaServicio = preguntaServicio;
    this._notificacionServicio = notificacionServicio;
  }

  generarResumen() {
    const evidencias = this._evidenciaServicio.obtenerEvidencias();
    const revisiones = this._revisionServicio.obtenerRevisiones();
    const observaciones = this._observacionServicio.obtenerObservaciones();
    const preguntas = this._preguntaServicio.obtenerPreguntas();

    const idsEvidenciasRevisadas = new Set(revisiones.map(r => r.evidenciaId));
    const totalEvidencias = evidencias.length;
    const evidenciasRevisadas = [...idsEvidenciasRevisadas].filter(id =>
      evidencias.some(e => e.id === id)
    ).length;

    const conteoEstados = {};
    revisiones.forEach(r => {
      conteoEstados[r.estado] = (conteoEstados[r.estado] || 0) + 1;
    });

    return {
      totalEvidencias,
      evidenciasRevisadas,
      evidenciasPendientes: Math.max(totalEvidencias - evidenciasRevisadas, 0),
      totalRevisiones: revisiones.length,
      conteoEstados,
      totalObservaciones: observaciones.length,
      totalPreguntas: preguntas.length,
      totalNotificaciones: this._notificacionServicio.obtenerNotificaciones().length,
      notificacionesNoLeidas: this._notificacionServicio.contarNoLeidas(),
    };
  }
}
