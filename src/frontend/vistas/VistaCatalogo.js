import { Vista } from './Vista.js';
import { icono, iconoWhatsApp } from '../utils/iconos.js';
import { moneda, escapar, slug } from '../utils/formato.js';

export class VistaCatalogo extends Vista {
  get titulo() { return 'Catálogo'; }

  plantilla() {
    const { texto, categoria } = this.ui.filtros;
    const productos = this.ui.controlador.consultarProductos(texto, categoria);
    const categorias = this.ui.controlador.inventario.categorias();
    const emp = this.ui.emprendedor;

    return `
      <section class="tienda">
        <div class="tienda__texto">
          <p class="tienda__sello">${escapar(emp.negocio)} vende en PULSO desde ${escapar(emp.ciudad)}</p>
          <h1>Muebles y electrodomésticos con entrega en la Sabana</h1>
          <p>Escoge, paga con Nequi o Daviplata y el negocio recibe tu pedido al instante por WhatsApp.</p>
        </div>
        <ul class="tienda__datos">
          <li><strong>Envío sin costo</strong> en Madrid, Mosquera, Funza y Facatativá</li>
          <li><strong>Armado incluido</strong> en muebles que lo necesitan</li>
          <li class="tienda__wa">${iconoWhatsApp}<span>Te atiende una persona, no un bot</span></li>
        </ul>
      </section>

      <nav class="filtros" aria-label="Categorías">
        ${categorias.map((c) => `
          <button class="filtro ${c === categoria ? 'filtro--activo' : ''}" data-categoria="${escapar(c)}"
            aria-pressed="${c === categoria}">${escapar(c)}</button>`).join('')}
      </nav>

      <p class="resultados" aria-live="polite">${this.#textoResultados(productos.length, texto)}</p>

      ${productos.length ? `<ul class="grilla">${productos.map((p) => this.#tarjeta(p)).join('')}</ul>`
        : `<div class="vacio"><p>No encontramos “${escapar(texto)}” en ${escapar(categoria)}.</p>
            <button class="boton boton--linea" data-limpiar>Ver todo el catálogo</button></div>`}`;
  }

  #textoResultados(total, texto) {
    const base = `${total} ${total === 1 ? 'producto' : 'productos'}`;
    return texto ? `${base} para “${escapar(texto)}”` : base;
  }

  #tarjeta(p) {
    const disponible = this.ui.controlador.inventario.disponible(p.id);
    const aviso = disponible === 0 ? 'Agotado' : disponible <= 2 ? `Quedan ${disponible}` : '';
    return `
      <li class="producto producto--${slug(p.categoria)}">
        <button class="producto__imagen" data-detalle="${p.id}" aria-label="Ver detalle de ${escapar(p.nombre)}">
          ${icono(p.categoria, 'icono', p.nombre)}
          ${aviso ? `<span class="producto__stock">${aviso}</span>` : ''}
        </button>
        <div class="producto__info">
          <p class="producto__tipo">${p.tipo()} con garantía de ${p.calcularGarantiaMeses()} meses</p>
          <h2 class="producto__nombre">${escapar(p.nombre)}</h2>
          <p class="producto__precio">${moneda(p.precio)}</p>
        </div>
        <button class="boton boton--agregar" data-agregar="${p.id}" ${disponible === 0 ? 'disabled' : ''}>
          Agregar al carrito
        </button>
      </li>`;
  }

  conectarEventos(raiz) {
    raiz.addEventListener('click', (e) => {
      const boton = e.target.closest('button');
      if (!boton) return;
      if (boton.dataset.categoria) this.ui.filtrar({ categoria: boton.dataset.categoria });
      if (boton.dataset.detalle) this.ui.abrirDetalle(boton.dataset.detalle);
      if (boton.dataset.agregar) this.ui.agregarAlCarrito(boton.dataset.agregar);
      if (boton.hasAttribute('data-limpiar')) this.ui.filtrar({ texto: '', categoria: 'Todas' });
    });
  }
}
