export interface MaterialSample {
  material: string;
  folio: string;
  date: string;
  units: number;
  amount: number;
}

export const MATERIAL_SAMPLES: ReadonlyArray<MaterialSample> = [
  {
    material: 'Cuaderno profesional',
    folio: '00127',
    date: '03 dic 2026',
    units: 12,
    amount: 1245,
  },
  {
    material: 'Marcadores',
    folio: '01402',
    date: '05 dic 2026',
    units: 4,
    amount: 85.5,
  },
  {
    material: 'Papel reciclado',
    folio: '03091',
    date: '09 dic 2026',
    units: 128,
    amount: 12580,
  },
];

export const ENROLLMENT_SAMPLES = [
  { enrollment: '001284', amount: 15420 },
  { enrollment: '008517', amount: 980.5 },
];

export const DOCUMENT_SAMPLES = [
  { name: 'Guía del laboratorio', folio: '00127', date: '03 dic 2026' },
  { name: 'Inventario de materiales', folio: '01402', date: '05 dic 2026' },
  { name: 'Reporte mensual', folio: '03091', date: '09 dic 2026' },
];

const currency = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
});

export function formatAmount(amount: number): string {
  return currency.format(amount);
}

export function parseAmount(value: string): number | null {
  const text = value.trim();
  if (!/^\$?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?$/.test(text)) return null;
  const amount = Number(text.replace(/[$,]/g, ''));
  return Number.isSafeInteger(Math.round(amount * 100)) ? amount : null;
}
