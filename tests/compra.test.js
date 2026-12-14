import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearSistema } from '../src/backend/crearSistema.js';
import { Cliente } from '../src/backend/modelos/Cliente.js';

const nuevoCliente = () => new Cliente({ nombre: 'Laura Gómez', telefono: '3104567890', ciudad: 'Madrid' });

test('pago aprobado: descuenta stock, vacía el carrito y avisa al emprendedor', async () => {
  const { controlador, emprendedor } = crearSistema({ latenciaMs: 0, retrasoMs: 0 });
  const cliente = nuevoCliente();
  const stockAntes = controlador.inventario.buscarPorId('cam-01').stock;

  controlador.agregarItem(cliente, 'cam-01', 2);
  const r = await controlador.crearPedido(cliente, 'nequi', '3104567890');

  assert.equal(r.ok, true);
  assert.equal(r.pedido.estado, 'pagado');
  assert.equal(controlador.inventario.buscarPorId('cam-01').stock, stockAntes - 2);
  assert.ok(cliente.carrito.estaVacio());
  await new Promise((ok) => setTimeout(ok, 10));
  assert.equal(emprendedor.notificaciones.length, 1);
});

test('pago rechazado: libera la reserva y conserva el carrito', async () => {
  const { controlador } = crearSistema({ latenciaMs: 0, retrasoMs: 0 });
  const cliente = nuevoCliente();
  controlador.pasarela.forzarRechazo = true;

  controlador.agregarItem(cliente, 'ele-01', 1);
  const r = await controlador.crearPedido(cliente, 'daviplata', '3104567890');

  assert.equal(r.ok, false);
  assert.equal(r.pedido.estado, 'rechazado');
  assert.equal(controlador.inventario.disponible('ele-01'), 3);
  assert.equal(cliente.carrito.cantidadProductos, 1);
});

test('no deja agregar más unidades de las que hay', () => {
  const { controlador } = crearSistema();
  const cliente = nuevoCliente();
  const r = controlador.agregarItem(cliente, 'ele-03', 2);
  assert.equal(r.ok, false);
});

test('número de celular inválido se rechaza', async () => {
  const { controlador } = crearSistema({ latenciaMs: 0 });
  const cliente = nuevoCliente();
  controlador.agregarItem(cliente, 'sal-02', 1);
  const r = await controlador.crearPedido(cliente, 'nequi', '12345');
  assert.equal(r.ok, false);
  assert.match(r.mensaje, /no es un celular válido/);
});
