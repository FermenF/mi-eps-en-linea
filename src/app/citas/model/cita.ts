export interface Especialidad {
  id: string;
  nombre: string;
  detalle: string;
}

export interface Sede {
  id: string;
  nombre: string;
  direccion: string;
}

export interface Horario {
  id: string;
  inicio: string;
  profesional: string;
}

export interface Cita {
  id: string;
  personaId: string;
  especialidad: string;
  sede: string;
  direccion: string;
  profesional: string;
  inicio: string;
  estado: 'programada' | 'cancelada';
}

export interface SolicitudCita {
  personaId: string;
  horarioId: string;
}

export const PASOS = ['especialidad', 'sede', 'horario', 'confirmar'] as const;
export type Paso = (typeof PASOS)[number];

export const HORAS_MINIMAS_PARA_CANCELAR = 24;

export function puedeCancelarse(cita: Cita, ahora: Date = new Date()): boolean {
  if (cita.estado !== 'programada') return false;
  const horas = (new Date(cita.inicio).getTime() - ahora.getTime()) / 3_600_000;
  return horas >= HORAS_MINIMAS_PARA_CANCELAR;
}
