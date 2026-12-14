import { Vista } from './Vista.js';
import { moneda, escapar, fechaCorta } from '../utils/formato.js';

export class VistaComprobante extends Vista {
  get titulo() { return 'Comprobante'; }

  plantilla() {
    const pedido = this.ui.ultimoPedido;
    if (!pedido) {
      return `<section class="pagina pagina--angosta vacio"><h1>Aún no tienes compras</h1>
        <a class="boton" href="#/catalogo">Ir al catálogo</a></section>`;
    }

    return `
      <section class="pagina pagina--angosta">
        <article class="comprobante">
          <header class="comprobante__cabeza">
            <p>Pago aprobado</p>
            <h1>Pedido ${pedido.codigo}</h1>
            <p>${fechaCorta(pedido.fecha)}, ${escapar(pedido.metodoPago)}, transacción ${escapar(pedido.idTransaccion)}</p>
          </header>
          <table>
            <thead><tr><th>Producto</th><th>Cant.</th><th>Subtotal</th></tr></thead>
            <tbody>
              ${pedido.lineas.map((l) => `
                <tr><td>${escapar(l.nombre)}</td><td>${l.cantidad}</td><td>${moneda(l.subtotal)}</td></tr>`).join('')}
            </tbody>
            <tfoot>
              <tr><td colspan="2">Envío a ${escapar(pedido.cliente.ciudad)}</td>
                <td>${pedido.envio === 0 ? 'Sin costo' : moneda(pedido.envio)}</td></tr>
              <tr class="comprobante__total"><td colspan="2">Total pagado</td><td>${moneda(pedido.total)}</td></tr>
            </tfoot>
          </table>
          <p class="comprobante__nota">
            ${escapar(this.ui.emprendedor.negocio)} ya recibió tu pedido por WhatsApp y te va a escribir
            al ${escapar(pedido.cliente.telefono)} para cuadrar la entrega.
          </p>
        </article>
        <div class="acciones">
          <a class="boton" href="#/catalogo">Volver al catálogo</a>
          <a class="enlace" href="#/panel">Ver cómo le llega al emprendedor</a>
        </div>
      </section>`;
  }
}
