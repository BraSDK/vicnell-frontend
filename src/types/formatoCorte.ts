export type TipoFormatoCorte = 'pliego' | 'corte';

export interface FormatoCorte {
  id?: number;
  nombre: string;
  tipo: TipoFormatoCorte;
  ancho: number;
  alto: number;
}