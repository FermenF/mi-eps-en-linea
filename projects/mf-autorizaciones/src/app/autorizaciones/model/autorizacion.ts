export type EstadoAutorizacion = 'aprobada' | 'pendiente' | 'negada';
export type FiltroAutorizacion = EstadoAutorizacion | 'todas';

export const FILTROS: { valor: FiltroAutorizacion; etiqueta: string }[] = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'aprobada', etiqueta: 'Aprobadas' },
  { valor: 'pendiente', etiqueta: 'Pendientes' },
  { valor: 'negada', etiqueta: 'Negadas' },
];

export interface Autorizacion {
  id: string;
  personaId: string;
  servicio: string;
  prestador: string;
  numero: string | null;
  estado: EstadoAutorizacion;
  vence: string | null;
  motivo?: string;
}

export function aFiltro(valor: string | undefined): FiltroAutorizacion {
  return FILTROS.some((f) => f.valor === valor) ? (valor as FiltroAutorizacion) : 'todas';
}

export function filtrarPorEstado(
  lista: Autorizacion[],
  filtro: FiltroAutorizacion,
): Autorizacion[] {
  return filtro === 'todas' ? lista : lista.filter((a) => a.estado === filtro);
}

export function enBloques(numero: string): string {
  return numero.replace(/(\d{4})(?=\d)/g, '$1 ');
}
