import { crearSistema } from './backend/crearSistema.js';
import { Cliente } from './backend/modelos/Cliente.js';
import { InterfazWeb } from './frontend/InterfazWeb.js';

const { controlador, notificaciones } = crearSistema();

// Cliente de ejemplo para no llenar el formulario en cada prueba
const cliente = new Cliente({ nombre: 'Laura Gómez', telefono: '3104567890', ciudad: 'Madrid' });

const ui = new InterfazWeb({ controlador, notificaciones, cliente });
ui.iniciar();
