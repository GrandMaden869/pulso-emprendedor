import { icono } from '../utils/iconos.js';
import { moneda, escapar, slug } from '../utils/formato.js';

// Ficha del producto dentro de un <dialog>
export class VistaDetalle {
  #dialogo;
  #ui;
  #productoId = null;

  constructor(ui, dialogo) {
    this.#ui = ui;
    this.#dialogo = dialogo;
    this.#dialogo.addEventListener('click', (e) => this.#alHacerClic(e));
  }

  abrir(productoId) {
    const p = this.#ui.controlador.inventario.buscarPorId(productoId);
    if (!p) return;
    this.#productoId = productoId;
    const disponible = this.#ui.controlador.inventario.disponible(p.id);
    const ciudad = this.#ui.cliente.ciudad;
    const envio = p.costoEnvio(ciudad);
    const ficha = Object.entries(p.fichaTecnica())
      .map(([clave, valor]) => `<dt>${escapar(clave)}</dt><dd>${escapar(valor)}</dd>`).join('');

    this.#dialogo.innerHTML = `
      <article class="detalle producto--${slug(p.categoria)}">
        <div class="detalle__imagen">${icono(p.categoria, 'icono icono--grande', p.nombre)}</div>
        <div class="detalle__info">
          <button class="detalle__cerrar" data-cerrar aria-label="Cerrar">×</button>
          <p class="producto__tipo">${escapar(p.categoria)}, ${p.tipo().toLowerCase()}</p>
          <h2>${escapar(p.nombre)}</h2>
          <p class="detalle__precio">${moneda(p.precio)}</p>
          <p>${escapar(p.descripcion)}</p>
          <dl class="ficha">
            ${ficha}
            <dt>Garantía</dt><dd>${p.calcularGarantiaMeses()} meses</dd>
            <dt>Envío a ${escapar(ciudad)}</dt><dd>${envio === 0 ? 'Sin costo' : moneda(envio)}</dd>
            <dt>Disponibles</dt><dd>${disponible} unidades</dd>
          </dl>
          <div class="detalle__acciones">
            <label>Cantidad
              <input type="number" name="cantidad" min="1" max="${Math.max(disponible, 1)}" value="1">
            </label>
            <button class="boton" data-agregar ${disponible === 0 ? 'disabled' : ''}>Agregar al carrito</button>
          </div>
        </div>
      </article>`;
    this.#dialogo.showModal();
  }

  cerrar() {
    this.#dialogo.close();
  }

  #alHacerClic(e) {
    if (e.target === this.#dialogo || e.target.closest('[data-cerrar]')) return this.cerrar();
    if (e.target.closest('[data-agregar]')) {
      const cantidad = Number(this.#dialogo.querySelector('[name="cantidad"]').value) || 1;
      if (this.#ui.agregarAlCarrito(this.#productoId, cantidad)) this.cerrar();
    }
  }
}
