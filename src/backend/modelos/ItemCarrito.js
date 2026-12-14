export class ItemCarrito {
  #producto;
  #cantidad;

  constructor(producto, cantidad = 1) {
    if (cantidad < 1) throw new Error('La cantidad mínima es 1');
    this.#producto = producto;
    this.#cantidad = cantidad;
  }

  get producto() { return this.#producto; }
  get cantidad() { return this.#cantidad; }

  set cantidad(valor) {
    if (valor < 1) throw new Error('La cantidad mínima es 1');
    this.#cantidad = valor;
  }

  subtotal() {
    return this.#producto.precio * this.#cantidad;
  }
}
