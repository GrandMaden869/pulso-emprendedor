const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

// Simula la conexión con Nequi y Daviplata
export class PasarelaPago {
  #metodos = new Map();
  #latenciaMs;
  #forzarRechazo = false;

  constructor(metodos = [], { latenciaMs = 900 } = {}) {
    metodos.forEach((m) => this.#metodos.set(m.id, m));
    this.#latenciaMs = latenciaMs;
  }

  get metodos() { return [...this.#metodos.values()]; }

  // Interruptor de la demo para mostrar la rama de pago rechazado
  set forzarRechazo(valor) { this.#forzarRechazo = Boolean(valor); }
  get forzarRechazo() { return this.#forzarRechazo; }

  obtenerMetodo(id) {
    const metodo = this.#metodos.get(id);
    if (!metodo) throw new Error(`Método de pago no disponible: ${id}`);
    return metodo;
  }

  async procesarPago(total, metodoId, cuenta) {
    const metodo = this.obtenerMetodo(metodoId);
    const totalCobrado = total + metodo.comision(total);
    await esperar(this.#latenciaMs);

    const error = metodo.validar(totalCobrado, cuenta);
    if (error) return { aprobado: false, motivo: error };
    if (this.#forzarRechazo) {
      return { aprobado: false, motivo: `${metodo.nombre} rechazó el pago por saldo insuficiente` };
    }

    const idTransaccion = `${metodo.id.slice(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    return { aprobado: true, idTransaccion, totalCobrado };
  }
}
