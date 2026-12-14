export class Emprendedor {
  #id;
  #nombre;
  #negocio;
  #ciudad;
  #whatsapp;
  #notificaciones = [];
  #ventas = [];

  constructor({ id, nombre, negocio, ciudad, whatsapp }) {
    this.#id = id;
    this.#nombre = nombre;
    this.#negocio = negocio;
    this.#ciudad = ciudad;
    this.#whatsapp = whatsapp;
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get negocio() { return this.#negocio; }
  get ciudad() { return this.#ciudad; }
  get whatsapp() { return this.#whatsapp; }
  get notificaciones() { return [...this.#notificaciones]; }
  get ventas() { return [...this.#ventas]; }

  // La llama ServicioNotificaciones cuando entra un pedido pagado
  recibirNotificacion(notificacion) {
    this.#notificaciones.unshift(notificacion);
    if (notificacion.pedido) this.#ventas.push(notificacion.pedido);
  }

  totalVendido() {
    return this.#ventas.reduce((suma, pedido) => suma + pedido.total, 0);
  }
}
