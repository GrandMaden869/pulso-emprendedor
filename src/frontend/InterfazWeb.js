import { VistaCatalogo } from './vistas/VistaCatalogo.js';
import { VistaCarrito } from './vistas/VistaCarrito.js';
import { VistaPago } from './vistas/VistaPago.js';
import { VistaComprobante } from './vistas/VistaComprobante.js';
import { VistaPanel } from './vistas/VistaPanel.js';
import { VistaDetalle } from './vistas/VistaDetalle.js';
import { LineaPulso } from './componentes/LineaPulso.js';
import { Aviso } from './componentes/Aviso.js';

// Capa de presentación: habla con el controlador y decide qué pantalla mostrar
export class InterfazWeb {
  #raiz;
  #vistas;
  #vistaActual = null;
  #pulso;
  #contadorCarrito;
  #contadorAvisos;

  filtros = { texto: '', categoria: 'Todas' };
  ultimoPedido = null;

  constructor({ controlador, notificaciones, cliente, documento = document }) {
    this.controlador = controlador;
    this.cliente = cliente;
    this.emprendedor = controlador.emprendedor;

    this.#raiz = documento.querySelector('#app');
    this.#contadorCarrito = documento.querySelector('[data-contador-carrito]');
    this.#contadorAvisos = documento.querySelector('[data-contador-avisos]');
    this.#pulso = new LineaPulso(documento.querySelector('[data-pulso]'));
    this.aviso = new Aviso(documento.querySelector('[data-avisos]'));
    this.detalle = new VistaDetalle(this, documento.querySelector('#detalle'));

    this.#vistas = {
      catalogo: new VistaCatalogo(this),
      carrito: new VistaCarrito(this),
      pago: new VistaPago(this),
      comprobante: new VistaComprobante(this),
      panel: new VistaPanel(this),
    };

    // Llega un aviso de WhatsApp: se actualiza el contador del panel
    notificaciones.suscribir(() => {
      this.#actualizarContadores();
      if (this.#vistaActual === this.#vistas.panel) this.refrescar();
    });

    this.#conectarBuscador(documento.querySelector('[data-buscador]'));
    window.addEventListener('hashchange', () => this.#enrutar());
  }

  iniciar() {
    this.#enrutar();
    this.#actualizarContadores();
  }

  irA(ruta) {
    if (location.hash === `#/${ruta}`) this.#enrutar();
    else location.hash = `/${ruta}`;
  }

  refrescar() {
    this.#vistaActual?.montar(this.#raiz);
    this.#actualizarContadores();
  }

  filtrar(cambios) {
    Object.assign(this.filtros, cambios);
    if (this.#vistaActual !== this.#vistas.catalogo) this.irA('catalogo');
    else this.refrescar();
  }

  abrirDetalle(productoId) {
    this.detalle.abrir(productoId);
  }

  agregarAlCarrito(productoId, cantidad = 1) {
    const respuesta = this.controlador.agregarItem(this.cliente, productoId, cantidad);
    if (!respuesta.ok) {
      this.aviso.mostrar(respuesta.mensaje, 'error');
      return false;
    }
    this.#pulso.latir();
    const nombre = this.controlador.inventario.buscarPorId(productoId).nombre;
    this.aviso.mostrar(`${nombre} quedó en tu carrito`);
    this.#actualizarContadores();
    return true;
  }

  async confirmarCompra({ nombre, telefono, ciudad, metodo, cuenta }) {
    this.cliente.actualizarDatos({ nombre, telefono, ciudad });
    const resultado = await this.controlador.crearPedido(this.cliente, metodo, cuenta);

    if (resultado.ok) {
      this.ultimoPedido = resultado.pedido;
      this.irA('comprobante');
    } else {
      this.#vistas.pago.mostrarError(resultado.mensaje);
      this.refrescar();
    }
  }

  #enrutar() {
    const ruta = location.hash.replace('#/', '') || 'catalogo';
    this.#vistaActual = this.#vistas[ruta] ?? this.#vistas.catalogo;
    this.refrescar();
    document.querySelectorAll('[data-ruta]').forEach((enlace) => {
      enlace.toggleAttribute('aria-current', enlace.dataset.ruta === ruta);
    });
    window.scrollTo({ top: 0 });
  }

  #conectarBuscador(form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.filtrar({ texto: form.q.value });
    });
    form.q.addEventListener('input', () => {
      if (form.q.value.length === 0 || form.q.value.length >= 3) this.filtrar({ texto: form.q.value });
    });
  }

  #actualizarContadores() {
    const cantidad = this.cliente.carrito.cantidadProductos;
    this.#contadorCarrito.textContent = cantidad;
    this.#contadorCarrito.hidden = cantidad === 0;
    const avisos = this.emprendedor.notificaciones.length;
    this.#contadorAvisos.textContent = avisos;
    this.#contadorAvisos.hidden = avisos === 0;
  }
}
