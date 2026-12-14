import { Vista } from './Vista.js';
import { moneda, escapar, fechaCorta } from '../utils/formato.js';

// Lo que ve el emprendedor: avisos de WhatsApp, ventas y stock bajo
export class VistaPanel extends Vista {
  get titulo() { return 'Panel del emprendedor'; }

  plantilla() {
    const emp = this.ui.emprendedor;
    const avisos = emp.notificaciones;
    const bajos = this.ui.controlador.inventario.stockBajo(2);

    return `
      <section class="pagina panel">
        <header class="panel__cabeza">
          <h1>Hola, ${escapar(emp.negocio)}</h1>
          <p>Esto es lo que ha entrado por PULSO hoy.</p>
        </header>

        <dl class="cifras">
          <div><dt>Pedidos pagados</dt><dd>${emp.ventas.length}</dd></div>
          <div><dt>Total vendido</dt><dd>${moneda(emp.totalVendido())}</dd></div>
          <div><dt>Productos por reponer</dt><dd>${bajos.length}</dd></div>
        </dl>

        <div class="panel__columnas">
          <section>
            <h2>Avisos de WhatsApp</h2>
            ${avisos.length ? `<ol class="chat">${avisos.map((n) => this.#burbuja(n)).join('')}</ol>`
              : `<p class="vacio__texto">Todavía no hay pedidos. Cuando alguien pague, el aviso aparece aquí y en tu WhatsApp.</p>`}
          </section>
          <section>
            <h2>Stock por reponer</h2>
            ${bajos.length ? `<ul class="stock">${bajos.map((p) => `
              <li><span>${escapar(p.nombre)}</span><strong>${p.stock} ${p.stock === 1 ? 'unidad' : 'unidades'}</strong></li>`).join('')}</ul>`
              : '<p class="vacio__texto">Todo tiene más de dos unidades.</p>'}
          </section>
        </div>
      </section>`;
  }

  #burbuja(n) {
    return `
      <li class="burbuja">
        <pre>${escapar(n.mensaje)}</pre>
        <p class="burbuja__pie">
          <time>${fechaCorta(n.fecha)}</time>
          <a href="${n.enlace}" target="_blank" rel="noopener">Abrir en WhatsApp</a>
        </p>
      </li>`;
  }
}
