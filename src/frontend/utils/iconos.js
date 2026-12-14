// Siluetas simples por categoría, en vez de fotos
const trazo = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';

const FIGURAS = {
  Salas: `<path d="M22 50V30a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v20"/><path d="M8 48a7 7 0 0 1 14 0v8h56v-8a7 7 0 0 1 14 0v24H8z"/><path d="M14 72v8M86 72v8"/>`,
  Comedores: `<path d="M20 44h60M28 44v34M72 44v34"/><path d="M10 30v48M10 58h12v20M90 30v48M90 58H78v20"/>`,
  Combos: `<path d="M10 70V42h80v28M10 56h80"/><path d="M18 42v-8a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v8M52 42v-8a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v8"/><path d="M10 70v8M90 70v8"/>`,
  Camas: `<path d="M10 76V30M10 58h80v18M90 58V46a6 6 0 0 0-6-6H40v18"/><path d="M18 50h16"/>`,
  Armarios: `<rect x="20" y="14" width="60" height="68" rx="2"/><path d="M50 14v68M44 46v8M56 46v8M20 70h60"/>`,
  Electrodomésticos: `<rect x="26" y="10" width="48" height="76" rx="4"/><path d="M26 38h48M34 20v10M34 46v14"/>`,
  Lavadora: `<rect x="22" y="12" width="56" height="72" rx="4"/><path d="M22 28h56M32 20h8"/><circle cx="50" cy="56" r="17"/><path d="M40 60c6 4 14 4 20-2"/>`,
  Televisor: `<rect x="8" y="16" width="84" height="52" rx="3"/><path d="M40 82h20M50 68v14"/>`,
};

// Algunos electrodomésticos tienen su propia silueta
const porNombre = (nombre) => {
  if (/lavadora/i.test(nombre)) return 'Lavadora';
  if (/televisor|tv/i.test(nombre)) return 'Televisor';
  return null;
};

export function icono(categoria, clase = 'icono', nombre = '') {
  const figura = FIGURAS[porNombre(nombre) ?? categoria] ?? FIGURAS.Salas;
  return `<svg class="${clase}" viewBox="0 0 100 96" aria-hidden="true" ${trazo}>${figura}</svg>`;
}


export const iconoWhatsApp = `<svg viewBox="0 0 24 24" aria-hidden="true" ${trazo.replace('3', '1.8')}>
  <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9 9.5c.5 2.4 2.4 4.4 5 5l1.2-1.4-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/></svg>`;
