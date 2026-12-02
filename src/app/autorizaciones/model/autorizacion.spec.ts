import { Autorizacion, aFiltro, enBloques, filtrarPorEstado } from './autorizacion';

const base = { personaId: 'p1', servicio: 'X', prestador: 'Y', numero: null, vence: null };
const lista: Autorizacion[] = [
  { ...base, id: 'a1', estado: 'aprobada' },
  { ...base, id: 'a2', estado: 'pendiente' },
  { ...base, id: 'a3', estado: 'aprobada' },
];

describe('reglas de Autorizaciones', () => {
  it('filtra por estado y «todas» devuelve la lista completa', () => {
    expect(filtrarPorEstado(lista, 'aprobada').map((a) => a.id)).toEqual(['a1', 'a3']);
    expect(filtrarPorEstado(lista, 'negada')).toEqual([]);
    expect(filtrarPorEstado(lista, 'todas')).toHaveLength(3);
  });

  it('normaliza el valor de la URL', () => {
    expect(aFiltro('pendiente')).toBe('pendiente');
    expect(aFiltro(undefined)).toBe('todas');
    expect(aFiltro('cualquier-cosa')).toBe('todas');
  });

  it('presenta el número en bloques de cuatro dígitos', () => {
    expect(enBloques('482019370256')).toBe('4820 1937 0256');
  });
});
