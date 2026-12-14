import { ItemCarrito } from './ItemCarrito.js';

// Guarda los ítems del cliente y calcula el total
export class Carrito {
  #items = new Map();
  #total = 0;

  get items() { return [...this.#items.values()]; }
  get total() { return this.#total; }
  get cantidadProductos() {
    return this.items.reduce((suma, item) => suma + item.cantidad, 0);
  }

  estaVacio() { return this.#items.size === 0; }

  cantidadDe(productoId) {
    return this.#items.get(productoId)?.cantidad ?? 0;
  }

  agregarItem(producto, cantidad = 1) {
    const existente = this.#items.get(producto.id);
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      this.#items.set(producto.id, new ItemCarrito(producto, cantidad));
    }
    return this.calcularTotal();
  }

  cambiarCantidad(productoId, cantidad) {
    const item = this.#items.get(productoId);
    if (!item) return this.#total;
    if (cantidad <= 0) return this.quitarItem(productoId);
    item.cantidad = cantidad;
    return this.calcularTotal();
  }

  quitarItem(productoId) {
    this.#items.delete(productoId);
    return this.calcularTotal();
  }

  vaciar() {
    this.#items.clear();
    this.#total = 0;
  }

  // Automensaje del diagrama de secuencia
  calcularTotal() {
    this.#total = this.items.reduce((suma, item) => suma + item.subtotal(), 0);
    return this.#total;
  }

  calcularEnvio(ciudad) {
    return this.items.reduce((suma, item) => suma + item.producto.costoEnvio(ciudad), 0);
  }
}
