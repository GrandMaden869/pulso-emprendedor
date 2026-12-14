const formatoCOP = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

// Avisa al emprendedor por WhatsApp sin hacer esperar al cliente
export class ServicioNotificaciones {
  #suscriptores = new Set();
  #retrasoMs;

  constructor({ retrasoMs = 1200 } = {}) {
    this.#retrasoMs = retrasoMs;
  }

  // Patrón observador: la interfaz se entera cuando llega un aviso
  suscribir(funcion) {
    this.#suscriptores.add(funcion);
    return () => this.#suscriptores.delete(funcion);
  }

  redactarMensaje(pedido) {
    const lineas = pedido.lineas.map((l) => `• ${l.cantidad} x ${l.nombre}`).join('\n');
    return [
      `Nuevo pedido ${pedido.codigo} en PULSO`,
      lineas,
      `Total: ${formatoCOP.format(pedido.total)} (${pedido.metodoPago})`,
      `Cliente: ${pedido.cliente.nombre} - ${pedido.cliente.telefono} - ${pedido.cliente.ciudad}`,
    ].join('\n');
  }

  enlaceWhatsApp(numero, mensaje) {
    return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  }

  // Mensaje asíncrono: devuelve una promesa y nadie la espera
  enviarConfirmacion(pedido, emprendedor) {
    const mensaje = this.redactarMensaje(pedido);
    return new Promise((resolver) => {
      setTimeout(() => {
        const notificacion = {
          pedido,
          mensaje,
          enlace: this.enlaceWhatsApp(emprendedor.whatsapp, mensaje),
          fecha: new Date(),
        };
        emprendedor.recibirNotificacion(notificacion);
        this.#suscriptores.forEach((fn) => fn(notificacion));
        resolver(notificacion);
      }, this.#retrasoMs);
    });
  }
}
