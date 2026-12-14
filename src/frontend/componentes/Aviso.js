import { escapar } from '../utils/formato.js';

// Mensajes cortos en la esquina, se van solos
export class Aviso {
  #zona;

  constructor(zona) {
    this.#zona = zona;
  }

  mostrar(texto, tipo = 'info', duracionMs = 3200) {
    const aviso = document.createElement('div');
    aviso.className = `aviso aviso--${tipo}`;
    aviso.setAttribute('role', tipo === 'error' ? 'alert' : 'status');
    aviso.innerHTML = `<p>${escapar(texto)}</p>`;
    this.#zona.append(aviso);
    setTimeout(() => aviso.remove(), duracionMs);
  }
}
