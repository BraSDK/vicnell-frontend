import type { FormatoCorte } from '../types/formatoCorte';

export const PLIEGOS_ESTANDAR: FormatoCorte[] = [
  { nombre: 'Pliego Estándar (70×100)', tipo: 'pliego', ancho: 70, alto: 100 },
  { nombre: 'Pliego Mercurio / Mayor (61×86)', tipo: 'pliego', ancho: 61, alto: 86 },
  { nombre: 'Medio Pliego (50×70)', tipo: 'pliego', ancho: 50, alto: 70 },
  { nombre: 'Medio Mercurio (43×61)', tipo: 'pliego', ancho: 43, alto: 61 },
  { nombre: 'SRA3 (Digital)', tipo: 'pliego', ancho: 32, alto: 45 },
  { nombre: 'A3 Plus / Super A3', tipo: 'pliego', ancho: 33, alto: 48.3 },
  { nombre: 'A3 Estándar', tipo: 'pliego', ancho: 29.7, alto: 42 },
  { nombre: 'Tabloide / Doble Carta', tipo: 'pliego', ancho: 27.9, alto: 43.2 },
];

export const CORTES_ESTANDAR: FormatoCorte[] = [
  { nombre: 'A4', tipo: 'corte', ancho: 21, alto: 29.7 },
  { nombre: 'A5 (Medio A4)', tipo: 'corte', ancho: 14.8, alto: 21 },
  { nombre: 'A6 (1/4 A4)', tipo: 'corte', ancho: 10.5, alto: 14.8 },
  { nombre: 'Carta (Letter)', tipo: 'corte', ancho: 21.6, alto: 27.9 },
  { nombre: 'Medio Carta', tipo: 'corte', ancho: 14, alto: 21.6 },
  { nombre: 'Oficio / Legal', tipo: 'corte', ancho: 21.6, alto: 33 },
  { nombre: 'Tarjeta de Presentación', tipo: 'corte', ancho: 9, alto: 5.5 },
  { nombre: 'Volante / Flyer Estándar', tipo: 'corte', ancho: 10, alto: 15 },
];