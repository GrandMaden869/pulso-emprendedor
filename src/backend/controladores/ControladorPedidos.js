import { Pedido } from '../modelos/Pedido.js';

// Coordina la compra igual que en el diagrama de secuencia
export class ControladorPedidos {
  #inventario;
  #pasarela;
  #notificaciones;
  #emprendedor;

  constructor({ inventario, pasarela, notificaciones, emprendedor }) {
    this.#inventario = inventario;
    this.#pasarela = pasarela;
    this.#notificaciones = notificaciones;
    this.#emprendedor = emprendedor;
  }

  get pasarela() { return this.#pasarela; }
  get inventario() { return this.#inventario; }
  get emprendedor() { return this.#emprendedor; }

  // GET /api/productos?q=
  consultarProductos(texto, categoria) {
    return this.#inventario.consultarDisponibilidad(texto, categoria);
  }

  // POST /api/carrito/items
  agregarItem(cliente, productoId, cantidad = 1) {
    const producto = this.#inventario.buscarPorId(productoId);
    if (!producto) return { ok: false, mensaje: 'Ese producto ya no está en el catálogo' };

    const yaEnCarrito = cliente.carrito.cantidadDe(productoId);
    if (this.#inventario.disponible(productoId) < yaEnCarrito + cantidad) {
      return { ok: false, mensaje: `Solo quedan ${producto.stock} unidades de ${producto.nombre}` };
    }
    const subtotal = cliente.carrito.agregarItem(producto, cantidad);
    return { ok: true, subtotal };
  }

  // POST /api/pedidos
  async crearPedido(cliente, metodoId, cuenta) {
    const metodo = this.#pasarela.obtenerMetodo(metodoId);
    const pedido = new Pedido({ cliente, metodoPago: metodo.nombre });
    const items = pedido.itemsParaInventario();

    // 1. Se aparta el stock antes de cobrar
    try {
      this.#inventario.reservarStock(items);
    } catch (error) {
      pedido.marcarRechazado(error.message);
      return { ok: false, pedido, mensaje: error.message };
    }

    // 2. Se cobra con la billetera escogida
    const resultado = await this.#pasarela.procesarPago(pedido.total, metodoId, cuenta);

    // 3. Fragmento alt: pago aprobado o rechazado
    if (resultado.aprobado) {
      this.#inventario.descontarStock(items);
      pedido.marcarPagado(resultado.idTransaccion);
      cliente.registrarPedido(pedido);
      cliente.carrito.vaciar();
      this.#notificaciones.enviarConfirmacion(pedido, this.#emprendedor); // sin await
      return { ok: true, pedido };
    }

    this.#inventario.liberarStock(items);
    pedido.marcarRechazado(resultado.motivo);
    return { ok: false, pedido, mensaje: resultado.motivo };
  }
}
