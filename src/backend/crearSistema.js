import { Mueble } from './modelos/Mueble.js';
import { Electrodomestico } from './modelos/Electrodomestico.js';
import { Emprendedor } from './modelos/Emprendedor.js';
import { Inventario } from './servicios/Inventario.js';
import { PasarelaPago } from './servicios/PasarelaPago.js';
import { ServicioNotificaciones } from './servicios/ServicioNotificaciones.js';
import { Nequi } from './servicios/pagos/Nequi.js';
import { Daviplata } from './servicios/pagos/Daviplata.js';
import { ControladorPedidos } from './controladores/ControladorPedidos.js';
import { EMPRENDEDOR, MUEBLES, ELECTRODOMESTICOS } from './datos/catalogo.js';

// Arma todos los objetos y los conecta (hace las veces del contenedor de Symfony)
export function crearSistema({ latenciaMs = 900, retrasoMs = 1200 } = {}) {
  const emprendedor = new Emprendedor(EMPRENDEDOR);
  const productos = [
    ...MUEBLES.map((d) => new Mueble({ ...d, emprendedorId: emprendedor.id })),
    ...ELECTRODOMESTICOS.map((d) => new Electrodomestico({ ...d, emprendedorId: emprendedor.id })),
  ];

  const inventario = new Inventario(productos);
  const pasarela = new PasarelaPago([new Nequi(), new Daviplata()], { latenciaMs });
  const notificaciones = new ServicioNotificaciones({ retrasoMs });
  const controlador = new ControladorPedidos({ inventario, pasarela, notificaciones, emprendedor });

  return { controlador, notificaciones, emprendedor };
}
