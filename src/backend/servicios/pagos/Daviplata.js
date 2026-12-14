import { MetodoPago } from './MetodoPago.js';

export class Daviplata extends MetodoPago {
  get id() { return 'daviplata'; }
  get nombre() { return 'Daviplata'; }
  get topePorTransaccion() { return 6_000_000; }

  // Daviplata cobra una comisión pequeña a compras grandes
  comision(total) {
    return total > 3_000_000 ? 4900 : 0;
  }
}
