import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Producto } from '../src/backend/modelos/Producto.js';
import { Mueble } from '../src/backend/modelos/Mueble.js';
import { Electrodomestico } from '../src/backend/modelos/Electrodomestico.js';
import { Carrito } from '../src/backend/modelos/Carrito.js';

const silla = () => new Mueble({ id: 'm1', nombre: 'Silla', precio: 100000, categoria: 'Comedores',
  stock: 5, material: 'Madera maciza', medidas: '45 x 45 cm' });
const nevera = () => new Electrodomestico({ id: 'e1', nombre: 'Nevera', precio: 2000000,
  categoria: 'Electrodomésticos', stock: 2, marca: 'LG', eficiencia: 'A+' });

test('Producto no se puede instanciar directamente', () => {
  assert.throws(() => new Producto({ id: 'x', nombre: 'x', precio: 1 }), /abstracta/);
});

test('el precio no puede ser negativo ni cero', () => {
  assert.throws(() => new Mueble({ id: 'x', nombre: 'x', precio: 0, material: 'Pino' }));
  const s = silla();
  assert.throws(() => { s.precio = -5; });
});

test('polimorfismo: cada tipo calcula garantía y envío distinto', () => {
  assert.equal(silla().calcularGarantiaMeses(), 24);
  assert.equal(nevera().calcularGarantiaMeses(), 36);
  assert.equal(silla().costoEnvio('Madrid'), 0);
  assert.equal(silla().costoEnvio('Bogotá'), 60000);
  assert.equal(nevera().costoEnvio('Madrid'), 30000 + 20000);
});

test('el carrito suma cantidades del mismo producto y recalcula el total', () => {
  const carrito = new Carrito();
  const s = silla();
  carrito.agregarItem(s, 2);
  carrito.agregarItem(s, 1);
  assert.equal(carrito.items.length, 1);
  assert.equal(carrito.cantidadProductos, 3);
  assert.equal(carrito.total, 300000);
  carrito.cambiarCantidad('m1', 0);
  assert.ok(carrito.estaVacio());
});
