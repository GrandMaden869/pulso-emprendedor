// Clase base abstracta: todo lo que se vende en la plataforma
export class Producto {
  #id;
  #nombre;
  #precio;
  #categoria;
  #stock;
  #descripcion;
  #emprendedorId;

  constructor({ id, nombre, precio, categoria, stock = 0, descripcion = '', emprendedorId }) {
    if (new.target === Producto) {
      throw new Error('Producto es abstracta, usa Mueble o Electrodomestico');
    }
    if (precio <= 0) throw new Error('El precio debe ser mayor a cero');
    if (stock < 0) throw new Error('El stock no puede ser negativo');

    this.#id = id;
    this.#nombre = nombre;
    this.#precio = precio;
    this.#categoria = categoria;
    this.#stock = stock;
    this.#descripcion = descripcion;
    this.#emprendedorId = emprendedorId;
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get precio() { return this.#precio; }
  get categoria() { return this.#categoria; }
  get stock() { return this.#stock; }
  get descripcion() { return this.#descripcion; }
  get emprendedorId() { return this.#emprendedorId; }

  set precio(nuevo) {
    if (nuevo <= 0) throw new Error('El precio debe ser mayor a cero');
    this.#precio = nuevo;
  }

  // Solo el inventario debería llamar esto
  ajustarStock(delta) {
    if (this.#stock + delta < 0) throw new Error(`No hay stock suficiente de ${this.#nombre}`);
    this.#stock += delta;
  }

  coincideCon(texto) {
    const limpio = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    return limpio(this.#nombre).includes(limpio(texto)) || limpio(this.#categoria).includes(limpio(texto));
  }

  // Métodos que cada subclase responde a su manera (polimorfismo)
  tipo() { throw new Error('tipo() se implementa en la subclase'); }
  calcularGarantiaMeses() { throw new Error('calcularGarantiaMeses() se implementa en la subclase'); }
  costoEnvio(ciudad) { throw new Error('costoEnvio() se implementa en la subclase'); }
  fichaTecnica() { return {}; }

  resumen() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      precio: this.#precio,
      categoria: this.#categoria,
      stock: this.#stock,
      tipo: this.tipo(),
      garantia: this.calcularGarantiaMeses(),
    };
  }
}
