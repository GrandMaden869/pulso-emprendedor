import { Vista } from './Vista.js';
import { icono } from '../utils/iconos.js';
import { moneda, escapar, slug } from '../utils/formato.js';

export class VistaCarrito extends Vista {
  get titulo() { return 'Tu carrito'; }

  plantilla() {
    const { carrito, ciudad } = this.ui.cliente;
    if (carrito.estaVacio()) {
      return `
        <section class="pagina pagina--angosta vacio">
          <h1>Tu carrito está vacío</h1>
          <p>Agrega lo que te guste del catálogo y aquí verás el total con envío.</p>
          <a class="boton" href="#/catalogo">Ir al catálogo</a>
        </section>`;
    }

    const envio = carrito.calcularEnvio(ciudad);
    return `
      <section class="pagina carrito">
        <h1>Tu carrito</h1>
        <ul class="carrito__lista">
          ${carrito.items.map((item) => this.#linea(item)).join('')}
        </ul>
        <aside class="resumen">
          <h2>Resumen</h2>
          <dl>
            <dt>Productos (${carrito.cantidadProductos})</dt><dd>${moneda(carrito.total)}</dd>
            <dt>Envío a ${escapar(ciudad)}</dt><dd>${envio === 0 ? 'Sin costo' : moneda(envio)}</dd>
            <dt class="resumen__total">Total</dt><dd class="resumen__total">${moneda(carrito.total + envio)}</dd>
          </dl>
          <a class="boton boton--ancho" href="#/pago">Continuar al pago</a>
          <a class="enlace" href="#/catalogo">Seguir comprando</a>
        </aside>
      </section>`;
  }

  #linea(item) {
    const p = item.producto;
    return `
      <li class="linea producto--${slug(p.categoria)}">
        <span class="linea__icono">${icono(p.categoria, 'icono', p.nombre)}</span>
        <div>
          <h3>${escapar(p.nombre)}</h3>
          <p class="producto__tipo">${moneda(p.precio)} c/u</p>
        </div>
        <div class="contador" role="group" aria-label="Cantidad de ${escapar(p.nombre)}">
          <button data-restar="${p.id}" aria-label="Quitar una">−</button>
          <output>${item.cantidad}</output>
          <button data-sumar="${p.id}" aria-label="Agregar una">+</button>
        </div>
        <p class="linea__subtotal">${moneda(item.subtotal())}</p>
        <button class="enlace" data-quitar="${p.id}">Quitar</button>
      </li>`;
  }

  conectarEventos(raiz) {
    raiz.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const { carrito } = this.ui.cliente;
      if (b.dataset.sumar) this.ui.agregarAlCarrito(b.dataset.sumar);
      if (b.dataset.restar) carrito.cambiarCantidad(b.dataset.restar, carrito.cantidadDe(b.dataset.restar) - 1);
      if (b.dataset.quitar) carrito.quitarItem(b.dataset.quitar);
      this.ui.refrescar();
    });
  }
}
