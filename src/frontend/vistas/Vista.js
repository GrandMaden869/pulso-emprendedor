// Clase base de las pantallas: cada una sabe pintarse y escuchar sus eventos
export class Vista {
  constructor(ui) {
    if (new.target === Vista) throw new Error('Vista es abstracta');
    this.ui = ui;
  }

  get titulo() { return 'PULSO'; }

  plantilla() {
    throw new Error('plantilla() se implementa en cada vista');
  }

  conectarEventos(raiz) {}

  // Cada montaje usa un contenedor nuevo para no acumular eventos viejos
  montar(raiz) {
    const contenedor = document.createElement('div');
    contenedor.className = 'vista';
    contenedor.innerHTML = this.plantilla();
    raiz.replaceChildren(contenedor);
    this.conectarEventos(contenedor);
    document.title = `${this.titulo} | PULSO Emprendedor`;
  }
}
