export const ESTADOS = Object.freeze({
  PENDIENTE: 'pendiente',
  PAGADO: 'pagado',
  RECHAZADO: 'rechazado',
});

export class Pedido {
  static #consecutivo = 1000;

  #codigo;
  #cliente;
  #lineas;
  #subtotal;
  #envio;
  #metodoPago;
  #estado = ESTADOS.PENDIENTE;
  #idTransaccion = null;
  #motivoRechazo = null;
  #fecha = new Date();

  constructor({ cliente, metodoPago }) {
    const carrito = cliente.carrito;
    if (carrito.estaVacio()) throw new Error('No se puede crear un pedido con el carrito vacío');

    Pedido.#consecutivo += 1;
    this.#codigo = `PE-${Pedido.#consecutivo}`;
    this.#cliente = cliente;
    this.#metodoPago = metodoPago;
    // Copia de las líneas: si el carrito cambia, el pedido no
    this.#lineas = carrito.items.map((item) => ({
      productoId: item.producto.id,
      nombre: item.producto.nombre,
      precio: item.producto.precio,
      cantidad: item.cantidad,
      subtotal: item.subtotal(),
    }));
    this.#subtotal = carrito.calcularTotal();
    this.#envio = carrito.calcularEnvio(cliente.ciudad);
  }

  get codigo() { return this.#codigo; }
  get cliente() { return this.#cliente; }
  get lineas() { return this.#lineas.map((l) => ({ ...l })); }
  get subtotal() { return this.#subtotal; }
  get envio() { return this.#envio; }
  get total() { return this.#subtotal + this.#envio; }
  get metodoPago() { return this.#metodoPago; }
  get estado() { return this.#estado; }
  get idTransaccion() { return this.#idTransaccion; }
  get motivoRechazo() { return this.#motivoRechazo; }
  get fecha() { return this.#fecha; }

  itemsParaInventario() {
    return this.#lineas.map(({ productoId, cantidad }) => ({ productoId, cantidad }));
  }

  marcarPagado(idTransaccion) {
    if (this.#estado !== ESTADOS.PENDIENTE) throw new Error('El pedido ya fue procesado');
    this.#estado = ESTADOS.PAGADO;
    this.#idTransaccion = idTransaccion;
  }

  marcarRechazado(motivo) {
    if (this.#estado !== ESTADOS.PENDIENTE) throw new Error('El pedido ya fue procesado');
    this.#estado = ESTADOS.RECHAZADO;
    this.#motivoRechazo = motivo;
  }
}
