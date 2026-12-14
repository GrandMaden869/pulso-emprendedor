// Controla existencias y reservas mientras se procesa un pago
export class Inventario {
  #productos = new Map();
  #reservas = new Map(); // productoId -> unidades apartadas

  constructor(productos = []) {
    productos.forEach((p) => this.registrar(p));
  }

  registrar(producto) {
    this.#productos.set(producto.id, producto);
  }

  buscarPorId(id) {
    return this.#productos.get(id) ?? null;
  }

  disponible(productoId) {
    const producto = this.buscarPorId(productoId);
    if (!producto) return 0;
    return producto.stock - (this.#reservas.get(productoId) ?? 0);
  }

  consultarDisponibilidad(texto = '', categoria = 'Todas') {
    return [...this.#productos.values()].filter((p) => {
      const enCategoria = categoria === 'Todas' || p.categoria === categoria;
      const coincide = !texto.trim() || p.coincideCon(texto.trim());
      return enCategoria && coincide;
    });
  }

  categorias() {
    const unicas = new Set([...this.#productos.values()].map((p) => p.categoria));
    return ['Todas', ...unicas];
  }

  // Valida todo antes de apartar, así no queda una reserva a medias
  reservarStock(items) {
    const faltante = items.find(({ productoId, cantidad }) => this.disponible(productoId) < cantidad);
    if (faltante) {
      const nombre = this.buscarPorId(faltante.productoId)?.nombre ?? faltante.productoId;
      throw new Error(`Ya no hay unidades suficientes de ${nombre}`);
    }
    items.forEach(({ productoId, cantidad }) => {
      this.#reservas.set(productoId, (this.#reservas.get(productoId) ?? 0) + cantidad);
    });
    return true;
  }

  descontarStock(items) {
    items.forEach(({ productoId, cantidad }) => {
      this.buscarPorId(productoId).ajustarStock(-cantidad);
      this.#soltar(productoId, cantidad);
    });
  }

  liberarStock(items) {
    items.forEach(({ productoId, cantidad }) => this.#soltar(productoId, cantidad));
  }

  stockBajo(minimo = 3) {
    return [...this.#productos.values()].filter((p) => p.stock <= minimo);
  }

  #soltar(productoId, cantidad) {
    const restante = (this.#reservas.get(productoId) ?? 0) - cantidad;
    if (restante > 0) this.#reservas.set(productoId, restante);
    else this.#reservas.delete(productoId);
  }
}
