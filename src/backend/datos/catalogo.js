// Datos de prueba: el primer emprendedor de la plataforma
export const EMPRENDEDOR = {
  id: 'emp-01',
  nombre: 'Asesor Credimadrid',
  negocio: 'Credimadrid',
  ciudad: 'Madrid, Cundinamarca',
  whatsapp: '573000000000',
};

export const MUEBLES = [
  { id: 'sal-01', categoria: 'Salas', nombre: 'Sala modular Tominé', precio: 2890000, stock: 4,
    material: 'Tela antifluidos', medidas: '280 x 160 x 85 cm',
    descripcion: 'Sala en L de cinco puestos con chaise reversible.' },
  { id: 'sal-02', categoria: 'Salas', nombre: 'Sofá cama Sabana', precio: 1490000, stock: 7,
    material: 'Microfibra', medidas: '190 x 90 x 80 cm',
    descripcion: 'Se abre en un movimiento y queda como cama doble.' },
  { id: 'com-01', categoria: 'Comedores', nombre: 'Comedor Guatavita 6 puestos', precio: 2150000, stock: 3,
    material: 'Madera maciza', medidas: '180 x 90 x 76 cm',
    descripcion: 'Mesa en roble con seis sillas tapizadas.' },
  { id: 'com-02', categoria: 'Comedores', nombre: 'Comedor auxiliar Suba', precio: 790000, stock: 9,
    material: 'MDF laminado', medidas: '120 x 75 x 76 cm', requiereArmado: false,
    descripcion: 'Cuatro puestos, ideal para apartamento.' },
  { id: 'cmb-01', categoria: 'Combos', nombre: 'Combo alcoba completa', precio: 3490000, stock: 2,
    material: 'Madera maciza', medidas: 'Cama 140 x 190 cm + 2 mesas de noche',
    descripcion: 'Cama doble, colchón ortopédico y mesas de noche.' },
  { id: 'cam-01', categoria: 'Camas', nombre: 'Cama Facatativá 140', precio: 980000, stock: 6,
    material: 'Madera maciza', medidas: '140 x 190 cm',
    descripcion: 'Base con cajones y cabecero acolchado.' },
  { id: 'cam-02', categoria: 'Camas', nombre: 'Camarote Juvenil', precio: 1250000, stock: 2,
    material: 'Pino', medidas: '100 x 190 cm x 2',
    descripcion: 'Dos camas sencillas con escalera lateral.' },
  { id: 'arm-01', categoria: 'Armarios', nombre: 'Clóset El Rosal 3 puertas', precio: 1190000, stock: 5,
    material: 'MDF laminado', medidas: '150 x 200 x 55 cm',
    descripcion: 'Con espejo central, maletero y cajonera.' },
];

export const ELECTRODOMESTICOS = [
  { id: 'ele-01', categoria: 'Electrodomésticos', nombre: 'Nevera no frost 400 L', precio: 2690000, stock: 3,
    marca: 'Samsung', eficiencia: 'A+', voltaje: 110,
    descripcion: 'Congelador superior y dispensador de agua.' },
  { id: 'ele-02', categoria: 'Electrodomésticos', nombre: 'Lavadora carga superior 19 kg', precio: 1790000, stock: 5,
    marca: 'LG', eficiencia: 'A', voltaje: 110,
    descripcion: 'Ocho programas de lavado y motor inverter.' },
  { id: 'ele-03', categoria: 'Electrodomésticos', nombre: 'Televisor 55" 4K', precio: 2190000, stock: 1,
    marca: 'Samsung', eficiencia: 'A++', voltaje: 110,
    descripcion: 'Smart TV con control por voz.' },
];
