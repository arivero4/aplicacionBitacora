/**
 * CAPA DE DATOS
 * Jerarquia de notificaciones. Cada subclase representa el modulo de origen
 * (Asesoria Pedagogica, Tutoria Academica o el Sistema) y sobrecarga
 * obtenerEtiqueta()/obtenerClaseCss() para que la presentacion las muestre
 * de forma distinta sin necesidad de condicionales por tipo (polimorfismo).
 */

class Notificacion {
  constructor(id, mensaje, fecha, leida) {
    this.id = id;
    this.mensaje = mensaje;
    this.fecha = fecha;
    this.leida = leida;
  }

  obtenerOrigen() {
    return 'Sistema';
  }

  obtenerEtiqueta() {
    return this.obtenerOrigen();
  }

  obtenerClaseCss() {
    return 'tipo-sistema';
  }
}

class NotificacionObservacion extends Notificacion {
  constructor(id, mensaje, fecha, leida, asesor) {
    super(id, mensaje, fecha, leida);
    this.asesor = asesor;
  }

  obtenerOrigen() {
    return 'Asesoria Pedagogica';
  }

  obtenerEtiqueta() {
    return `${this.obtenerOrigen()} - ${this.asesor}`;
  }

  obtenerClaseCss() {
    return 'tipo-observacion';
  }
}

class NotificacionRevision extends Notificacion {
  constructor(id, mensaje, fecha, leida, evidenciaNombre, estado) {
    super(id, mensaje, fecha, leida);
    this.evidenciaNombre = evidenciaNombre;
    this.estado = estado;
  }

  obtenerOrigen() {
    return 'Tutoria Academica';
  }

  obtenerEtiqueta() {
    return `${this.obtenerOrigen()} - ${this.estado}`;
  }

  obtenerClaseCss() {
    return 'tipo-revision';
  }
}

class NotificacionPendiente extends Notificacion {
  constructor(id, mensaje, fecha, leida, asignatura) {
    super(id, mensaje, fecha, leida);
    this.asignatura = asignatura;
  }

  obtenerOrigen() {
    return 'Pendiente Academico';
  }

  obtenerEtiqueta() {
    return this.asignatura ? `${this.obtenerOrigen()} - ${this.asignatura}` : this.obtenerOrigen();
  }

  obtenerClaseCss() {
    return 'tipo-pendiente';
  }
}
