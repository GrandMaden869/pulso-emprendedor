import { Vista } from './Vista.js';
import { moneda, escapar } from '../utils/formato.js';

const CIUDADES = ['Madrid', 'Mosquera', 'Funza', 'Facatativá', 'Bogotá', 'El Rosal'];

export class VistaPago extends Vista {
  #error = '';
  #procesando = false;

  get titulo() { return 'Pago'; }

  mostrarError(mensaje) {
    this.#error = mensaje;
    this.#procesando = false;
  }

  plantilla() {
    const { cliente, controlador } = this.ui;
    if (cliente.carrito.estaVacio()) {
      return `<section class="pagina pagina--angosta vacio"><h1>No hay nada por pagar</h1>
        <a class="boton" href="#/catalogo">Ir al catálogo</a></section>`;
    }
    const total = cliente.carrito.total + cliente.carrito.calcularEnvio(cliente.ciudad);
    const rechazo = controlador.pasarela.forzarRechazo;

    return `
      <section class="pagina pagina--angosta">
        <h1>Pago</h1>
        ${this.#error ? `
          <div class="alerta" role="alert">
            <p><strong>El pago no pasó.</strong> ${escapar(this.#error)}.</p>
            <p>Tu carrito sigue igual y las unidades se liberaron. Prueba con otro número o con la otra billetera.</p>
          </div>` : ''}
        <form class="formulario" novalidate>
          <fieldset>
            <legend>Tus datos</legend>
            <label>Nombre completo<input name="nombre" required value="${escapar(cliente.nombre)}"></label>
            <label>Celular de contacto<input name="telefono" inputmode="numeric" value="${escapar(cliente.telefono)}"></label>
            <label>Ciudad de entrega
              <select name="ciudad">
                ${CIUDADES.map((c) => `<option ${c === cliente.ciudad ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </label>
          </fieldset>
          <fieldset>
            <legend>Paga con</legend>
            <div class="billeteras">
              ${controlador.pasarela.metodos.map((m, i) => `
                <label class="billetera billetera--${m.id}">
                  <input type="radio" name="metodo" value="${m.id}" ${i === 0 ? 'checked' : ''}>
                  <span>${m.nombre}</span>
                </label>`).join('')}
            </div>
            <label>Número de la billetera<input name="cuenta" inputmode="numeric" placeholder="3001234567"
              value="${escapar(cliente.telefono)}"></label>
          </fieldset>
          <label class="interruptor">
            <input type="checkbox" name="rechazo" ${rechazo ? 'checked' : ''}>
            <span>Modo demo: simular que la billetera rechaza el pago</span>
          </label>
          <button class="boton boton--ancho" type="submit" ${this.#procesando ? 'disabled' : ''}>
            ${this.#procesando ? 'Procesando el pago…' : `Pagar ${moneda(total)}`}
          </button>
        </form>
      </section>`;
  }

  conectarEventos(raiz) {
    const form = raiz.querySelector('form');
    if (!form) return;

    form.ciudad.addEventListener('change', () => {
      this.ui.cliente.actualizarDatos({ ciudad: form.ciudad.value });
      this.ui.refrescar();
    });
    form.rechazo.addEventListener('change', () => {
      this.ui.controlador.pasarela.forzarRechazo = form.rechazo.checked;
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const datos = Object.fromEntries(new FormData(form));
      if (!datos.nombre.trim()) return this.ui.aviso.mostrar('Escribe tu nombre para el pedido', 'error');
      this.#error = '';
      this.#procesando = true;
      this.ui.refrescar();
      await this.ui.confirmarCompra(datos);
    });
  }
}
