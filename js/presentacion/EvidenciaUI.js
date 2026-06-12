/**
 * CAPA DE PRESENTACION
 * Gestiona la interfaz de usuario, eventos y renderizado del DOM.
 */

class EvidenciaUI {
  constructor(servicio) {
    this._servicio = servicio;
    this._idSeleccionado = null;
    this._archivoActual = null;
    this._modoEdicion = false;
  }

  inicializar() {
    this._asignarEventosMenu();
    this._asignarEventosBotones();
    this._asignarEventoFileInput();
    this._renderizarTabla();
    this._mostrarPanelBienvenida();
  }

  // ──────────────── MENU ────────────────

  _asignarEventosMenu() {
    document.querySelectorAll('.menu-principal').forEach(item => {
      item.addEventListener('click', () => {
        const subMenu = item.nextElementSibling;
        if (subMenu && subMenu.classList.contains('submenu')) {
          const abierto = subMenu.classList.contains('abierto');
          document.querySelectorAll('.submenu').forEach(s => s.classList.remove('abierto'));
          if (!abierto) subMenu.classList.add('abierto');
        }
      });
    });

    this._bindMenuItem('menu-gestion', () => this._mostrarPanelGestion());
  }

  _bindMenuItem(id, fn) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  }

  // ──────────────── PANELES ────────────────

  _mostrarPanelBienvenida() {
    Navegacion.mostrarPanel('bienvenida');
  }

  _mostrarPanelGestion() {
    Navegacion.mostrarPanel('panel-gestion');
    this._limpiarFormulario();
    this._renderizarTabla();
    this._renderizarComboEvidencias();
  }

  // ──────────────── EVENTOS BOTONES ────────────────

  _asignarEventosBotones() {
    document.getElementById('btn-salir').addEventListener('click', () => this._confirmarSalida());
    document.getElementById('btn-nueva').addEventListener('click', () => this._nuevaEvidencia());
    document.getElementById('btn-cargar').addEventListener('click', () => document.getElementById('file-input').click());
    document.getElementById('btn-aceptar').addEventListener('click', () => this._aceptar());
    document.getElementById('btn-modificar').addEventListener('click', () => this._iniciarModificacion());
    document.getElementById('btn-eliminar').addEventListener('click', () => this._eliminar());
    document.getElementById('btn-cancelar').addEventListener('click', () => this._cancelar());

    document.getElementById('combo-evidencias').addEventListener('change', e => {
      const id = parseInt(e.target.value);
      if (!isNaN(id)) this._seleccionarEvidencia(id);
    });
  }

  _asignarEventoFileInput() {
    const fileInput = document.getElementById('file-input');
    fileInput.addEventListener('change', e => {
      const archivo = e.target.files[0];
      if (archivo) {
        this._archivoActual = archivo.name;
        document.getElementById('lbl-archivo').textContent = archivo.name;
      }
    });
  }

  // ──────────────── LOGICA DE UI ────────────────

  _confirmarSalida() {
    const modal = document.getElementById('modal-salida');
    modal.classList.add('visible');
    document.getElementById('btn-si').onclick = () => window.close() || (document.body.innerHTML = '<div class="cerrado">Sistema cerrado. Cierre esta pestana.</div>');
    document.getElementById('btn-no').onclick = () => modal.classList.remove('visible');
  }

  _nuevaEvidencia() {
    this._limpiarFormulario();
    this._modoEdicion = false;
    this._idSeleccionado = null;
    document.getElementById('txt-fecha').value = this._servicio.obtenerFechaActual();
    document.getElementById('txt-fecha').disabled = true;
    document.getElementById('combo-tipo').selectedIndex = 0;
    document.getElementById('combo-evidencias').value = '';
  }

  _aceptar() {
    const nombre = document.getElementById('txt-nombre').value;
    const tipo = document.getElementById('combo-tipo').value;
    const descripcion = document.getElementById('txt-descripcion').value;

    if (this._modoEdicion && this._idSeleccionado !== null) {
      const resultado = this._servicio.modificarEvidencia(
        this._idSeleccionado, nombre, tipo, descripcion, this._archivoActual
      );
      this._mostrarMensaje(resultado.mensaje, resultado.exito);
      if (resultado.exito) {
        this._limpiarFormulario();
        this._modoEdicion = false;
        this._idSeleccionado = null;
      }
    } else {
      const resultado = this._servicio.crearEvidencia(nombre, tipo, descripcion, this._archivoActual);
      this._mostrarMensaje(resultado.mensaje, resultado.exito);
      if (resultado.exito) this._limpiarFormulario();
    }

    this._renderizarTabla();
    this._renderizarComboEvidencias();
  }

  _iniciarModificacion() {
    if (this._idSeleccionado === null) {
      this._mostrarMensaje('Seleccione una evidencia de la tabla o del combo.', false);
      return;
    }
    const ev = this._servicio.obtenerPorId(this._idSeleccionado);
    if (!ev) return;
    document.getElementById('txt-nombre').value = ev.nombre;
    document.getElementById('combo-tipo').value = ev.tipo;
    document.getElementById('txt-descripcion').value = ev.descripcion;
    document.getElementById('txt-fecha').value = ev.fechaCarga;
    document.getElementById('lbl-archivo').textContent = ev.archivo || 'Sin archivo';
    this._archivoActual = ev.archivo;
    this._modoEdicion = true;
  }

  _eliminar() {
    if (this._idSeleccionado === null) {
      this._mostrarMensaje('Seleccione una evidencia para eliminar.', false);
      return;
    }
    const ev = this._servicio.obtenerPorId(this._idSeleccionado);
    if (!ev) return;

    if (!confirm(`¿Eliminar la evidencia "${ev.nombre}"?`)) return;

    const resultado = this._servicio.eliminarEvidencia(this._idSeleccionado);
    this._mostrarMensaje(resultado.mensaje, resultado.exito);
    if (resultado.exito) {
      this._idSeleccionado = null;
      this._modoEdicion = false;
      this._limpiarFormulario();
      this._renderizarTabla();
      this._renderizarComboEvidencias();
    }
  }

  _cancelar() {
    this._limpiarFormulario();
    this._modoEdicion = false;
    this._idSeleccionado = null;
  }

  _seleccionarEvidencia(id) {
    this._idSeleccionado = id;
    this._resaltarFilaTabla(id);
  }

  _seleccionarFila(id) {
    this._idSeleccionado = id;
    this._resaltarFilaTabla(id);
    document.getElementById('combo-evidencias').value = id;
  }

  // ──────────────── RENDERIZADO ────────────────

  _renderizarTabla() {
    const tbody = document.getElementById('tabla-body');
    tbody.innerHTML = '';
    const evidencias = this._servicio.obtenerEvidencias();

    evidencias.forEach(ev => {
      const fila = document.createElement('tr');
      fila.dataset.id = ev.id;
      fila.innerHTML = `
        <td>${ev.id}</td>
        <td>${this._escapar(ev.nombre)}</td>
        <td>${this._escapar(ev.tipo)}</td>
        <td>${ev.fechaCarga}</td>
        <td class="celda-desc" title="${this._escapar(ev.descripcion)}">${this._escapar(ev.descripcion)}</td>
        <td class="celda-archivo" title="${this._escapar(ev.archivo)}">${this._escapar(ev.archivo) || '-'}</td>
      `;
      fila.addEventListener('click', () => this._seleccionarFila(ev.id));
      tbody.appendChild(fila);
    });

    if (evidencias.length === 0) {
      const fila = document.createElement('tr');
      fila.innerHTML = '<td colspan="6" class="sin-datos">Sin registros</td>';
      tbody.appendChild(fila);
    }
  }

  _renderizarComboEvidencias() {
    const combo = document.getElementById('combo-evidencias');
    const valorActual = combo.value;
    combo.innerHTML = '<option value="">-- Seleccionar --</option>';
    this._servicio.obtenerEvidencias().forEach(ev => {
      const opt = document.createElement('option');
      opt.value = ev.id;
      opt.textContent = ev.nombre;
      combo.appendChild(opt);
    });
    combo.value = valorActual;
  }

  _resaltarFilaTabla(id) {
    document.querySelectorAll('#tabla-body tr').forEach(fila => {
      fila.classList.toggle('seleccionada', parseInt(fila.dataset.id) === id);
    });
  }

  _limpiarFormulario() {
    document.getElementById('txt-nombre').value = '';
    document.getElementById('txt-descripcion').value = '';
    document.getElementById('txt-fecha').value = '';
    document.getElementById('combo-tipo').selectedIndex = 0;
    document.getElementById('lbl-archivo').textContent = 'Sin archivo seleccionado';
    document.getElementById('file-input').value = '';
    this._archivoActual = null;
    document.getElementById('msg-estado').textContent = '';
    document.getElementById('msg-estado').className = 'msg-estado';
  }

  _mostrarMensaje(texto, exito) {
    const el = document.getElementById('msg-estado');
    el.textContent = texto;
    el.className = 'msg-estado ' + (exito ? 'exito' : 'error');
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
