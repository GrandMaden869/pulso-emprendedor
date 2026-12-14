import { Carrito } from './Carrito.js';

export class Cliente {
  #nombre;
  #telefono;
  #ciudad;
  #carrito = new Carrito(); // composición: el carrito vive con el cliente
  #pedidos = [];

  constructor({ nombre, telefono, ciudad }) {
    this.#nombre = nombre;
    this.#telefono = telefono;
    this.#ciudad = ciudad;
  }

  get nombre() { return this.#nombre; }
  get telefono() { return this.#telefono; }
  get ciudad() { return this.#ciudad; }
  get carrito() { return this.#carrito; }
  get pedidos() { return [...this.#pedidos]; }

  actualizarDatos({ nombre, telefono, ciudad }) {
    if (nombre) this.#nombre = nombre;
    if (telefono) this.#telefono = telefono;
    if (ciudad) this.#ciudad = ciudad;
  }

  registrarPedido(pedido) {
    this.#pedidos.push(pedido);
  }
}
