# PULSO Emprendedor

Reingeniería, con programación orientada a objetos, de una tienda en línea para pequeños negocios. El primer emprendedor de la plataforma es Credimadrid (muebles y electrodomésticos, Madrid, Cundinamarca).

Proyecto final de Programación Orientada a Objetos, Universidad Iberoamericana.

## Qué hace

- Catálogo con búsqueda y filtros por categoría
- Ficha de producto con garantía y envío calculados por cada tipo de producto
- Carrito con total y envío según la ciudad
- Pago simulado con Nequi o Daviplata, con modo para simular un rechazo
- Comprobante del pedido
- Panel del emprendedor con los avisos de WhatsApp y el stock por reponer

Los pagos y el WhatsApp son simulados: no se cobra nada ni se envían mensajes reales.

## Cómo correrlo

Usa módulos de JavaScript, así que se abre con un servidor local (no con doble clic):

```bash
npm install        # solo instala sass
npm run sass       # compila styles/ a css/main.css
npx serve .        # o: python -m http.server 8080
```

Pruebas de las clases del backend (Node 20 o superior):

```bash
npm test
```

## Estructura

```
src/
  backend/            simula la API en Symfony
    modelos/          Producto, Mueble, Electrodomestico, Carrito, ItemCarrito, Cliente, Pedido, Emprendedor
    servicios/        Inventario, PasarelaPago, ServicioNotificaciones
      pagos/          MetodoPago, Nequi, Daviplata
    controladores/    ControladorPedidos
    datos/            catálogo de prueba
    crearSistema.js   crea los objetos y los conecta
  frontend/
    InterfazWeb.js    capa de presentación
    vistas/           una clase por pantalla (heredan de Vista)
    componentes/      LineaPulso, Aviso
    utils/
  main.js
styles/               SCSS por partes
tests/                pruebas con node:test
docs/                 mockups, diagrama de clases y capturas
```

## Publicarlo en GitHub Pages

1. Sube el repositorio a GitHub (incluye `css/main.css` ya compilado).
2. En el repositorio: Settings, luego Pages, luego Source: `Deploy from a branch`, rama `main`, carpeta `/ (root)`.
3. A los minutos queda en `https://TU-USUARIO.github.io/pulso-emprendedor/`.
