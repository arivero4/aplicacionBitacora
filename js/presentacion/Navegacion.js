/**
 * CAPA DE PRESENTACION
 * Utilidad compartida para alternar entre los paneles de contenido.
 * Usada por los distintos controladores de UI (uno por modulo del menu).
 */

const Navegacion = {
  mostrarPanel(id) {
    document.querySelectorAll('.panel-contenido').forEach(p => p.classList.remove('activo'));
    const panel = document.getElementById(id);
    if (panel) panel.classList.add('activo');
  }
};
