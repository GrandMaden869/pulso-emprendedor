// Clase abstracta para las billeteras digitales
export class MetodoPago {
  constructor() {
    if (new.target === MetodoPago) throw new Error('MetodoPago es abstracta');
  }

  get id() { throw new Error('id se implementa en la subclase'); }
  get nombre() { throw new Error('nombre se implementa en la subclase'); }
  get topePorTransaccion() { return 10_000_000; }

  // Celular colombiano: 10 dígitos y empieza por 3
  validarCuenta(numero) {
    return /^3\d{9}$/.test(String(numero).replace(/\s/g, ''));
  }

  comision(total) {
    return 0;
  }

  validar(total, cuenta) {
    if (!this.validarCuenta(cuenta)) return `El número ${cuenta} no es un celular válido para ${this.nombre}`;
    if (total > this.topePorTransaccion) return `El valor supera el tope de ${this.nombre} por transacción`;
    return null;
  }
}
