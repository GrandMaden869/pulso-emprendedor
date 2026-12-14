import { MetodoPago } from './MetodoPago.js';

export class Nequi extends MetodoPago {
  get id() { return 'nequi'; }
  get nombre() { return 'Nequi'; }
  get topePorTransaccion() { return 8_000_000; }
}
