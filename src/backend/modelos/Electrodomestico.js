import { Producto } from './Producto.js';

// Electrodomésticos: garantía de marca y envío con seguro
export class Electrodomestico extends Producto {
  #marca;
  #eficiencia;
  #voltaje;

  constructor({ marca, eficiencia = 'A', voltaje = 110, ...base }) {
    super(base);
    this.#marca = marca;
    this.#eficiencia = eficiencia;
    this.#voltaje = voltaje;
  }

  get marca() { return this.#marca; }

  tipo() { return 'Electrodoméstico'; }

  calcularGarantiaMeses() {
    // Las de mejor eficiencia traen un año extra de fábrica
    return this.#eficiencia.startsWith('A+') ? 36 : 24;
  }

  costoEnvio() {
    const seguro = Math.round(this.precio * 0.01);
    return 30000 + seguro;
  }

  fichaTecnica() {
    return {
      Marca: this.#marca,
      'Eficiencia energética': this.#eficiencia,
      Voltaje: `${this.#voltaje} V`,
    };
  }
}
