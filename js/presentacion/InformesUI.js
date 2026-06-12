/**
 * CAPA DE PRESENTACION
 * Modulo Tutores Academicos > Informes.
 */

class InformesUI {
  constructor(servicio) {
    this._servicio = servicio;
  }

  inicializar() {
    const menuItem = document.getElementById('menu-informes');
    if (menuItem) menuItem.addEventListener('click', () => this._mostrarPanel());

    document.getElementById('btn-actualizar-informe').addEventListener('click', () => this._renderizar());
  }

  _mostrarPanel() {
    Navegacion.mostrarPanel('panel-informes');
    this._renderizar();
  }

  _renderizar() {
    const resumen = this._servicio.generarResumen();
    const contenedor = document.getElementById('tarjetas-informe');
    contenedor.innerHTML = '';

    const tarjetas = [
      { etiqueta: 'Evidencias Cargadas', valor: resumen.totalEvidencias },
      { etiqueta: 'Evidencias Revisadas', valor: resumen.evidenciasRevisadas },
      { etiqueta: 'Evidencias Pendientes', valor: resumen.evidenciasPendientes },
      { etiqueta: 'Revisiones Registradas', valor: resumen.totalRevisiones },
      { etiqueta: 'Observaciones Registradas', valor: resumen.totalObservaciones },
      { etiqueta: 'Preguntas Publicadas', valor: resumen.totalPreguntas },
      { etiqueta: 'Notificaciones Generadas', valor: resumen.totalNotificaciones },
      { etiqueta: 'Notificaciones sin Leer', valor: resumen.notificacionesNoLeidas },
    ];

    tarjetas.forEach(t => {
      const div = document.createElement('div');
      div.className = 'tarjeta';
      div.innerHTML = `<div class="valor">${t.valor}</div><div class="etiqueta">${t.etiqueta}</div>`;
      contenedor.appendChild(div);
    });

    Object.entries(resumen.conteoEstados).forEach(([estado, cantidad]) => {
      const div = document.createElement('div');
      div.className = 'tarjeta';
      div.innerHTML = `<div class="valor">${cantidad}</div><div class="etiqueta">Revisiones: ${this._escapar(estado)}</div>`;
      contenedor.appendChild(div);
    });
  }

  _escapar(texto) {
    if (!texto) return '';
    return texto
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
