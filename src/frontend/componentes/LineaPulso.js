// La línea de pulso del encabezado: late cuando algo entra al carrito
export class LineaPulso {
  #svg;
  #trazo;

  constructor(contenedor) {
    contenedor.innerHTML = `
      <svg class="pulso" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true">
        <path class="pulso__base" d="M0 20h240"/>
        <path class="pulso__latido" d="M0 20h92l8-14 10 28 8-22 6 8h116"/>
      </svg>`;
    this.#svg = contenedor.querySelector('svg');
    this.#trazo = this.#svg.querySelector('.pulso__latido');
  }

  latir() {
    this.#svg.classList.remove('pulso--late');
    void this.#trazo.getBoundingClientRect(); // reinicia la animación
    this.#svg.classList.add('pulso--late');
  }
}
