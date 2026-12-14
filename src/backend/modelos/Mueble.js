import { Producto } from './Producto.js';

const CIUDADES_SIN_COSTO = ['madrid', 'mosquera', 'funza', 'facatativa'];

// Muebles: se entregan armados y el envío depende de la zona
export class Mueble extends Producto {
  #material;
  #medidas;
  #requiereArmado;

  constructor({ material, medidas, requiereArmado = true, ...base }) {
    super(base);
    this.#material = material;
    this.#medidas = medidas;
    this.#requiereArmado = requiereArmado;
  }

  get material() { return this.#material; }

  tipo() { return 'Mueble'; }

  calcularGarantiaMeses() {
    return this.#material === 'Madera maciza' ? 24 : 12;
  }

  costoEnvio(ciudad = '') {
    const zona = ciudad.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    if (CIUDADES_SIN_COSTO.includes(zona)) return 0;
    return this.#requiereArmado ? 60000 : 45000;
  }

  fichaTecnica() {
    return {
      Material: this.#material,
      Medidas: this.#medidas,
      Armado: this.#requiereArmado ? 'Incluido en la entrega' : 'No necesita',
    };
  }
}
