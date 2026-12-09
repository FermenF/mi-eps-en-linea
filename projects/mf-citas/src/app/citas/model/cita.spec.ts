import { Cita, puedeCancelarse } from './cita';

describe('puedeCancelarse', () => {
  const ahora = new Date('2026-12-01T10:00:00');
  const cita = (inicio: string, estado: Cita['estado'] = 'programada'): Cita => ({
    id: 'c1',
    personaId: 'p1',
    especialidad: 'Medicina general',
    sede: 'Sede Centro',
    direccion: 'Carrera 7 # 22-15',
    profesional: 'Dra. Laura Gómez',
    inicio,
    estado,
  });

  it('permite cancelar con 24 horas o más de anticipación', () => {
    expect(puedeCancelarse(cita('2026-12-02T10:00:00'), ahora)).toBe(true);
    expect(puedeCancelarse(cita('2026-12-04T09:20:00'), ahora)).toBe(true);
  });

  it('impide cancelar con menos de 24 horas', () => {
    expect(puedeCancelarse(cita('2026-12-02T09:59:00'), ahora)).toBe(false);
    expect(puedeCancelarse(cita('2026-12-01T15:00:00'), ahora)).toBe(false);
  });

  it('impide cancelar una cita que ya está cancelada', () => {
    expect(puedeCancelarse(cita('2026-12-10T10:00:00', 'cancelada'), ahora)).toBe(false);
  });
});
