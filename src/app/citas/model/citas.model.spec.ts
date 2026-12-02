import { TestBed } from '@angular/core/testing';
import { Especialidad, Horario, Sede } from './cita';
import { CitasModel } from './citas.model';

const general: Especialidad = { id: 'e1', nombre: 'Medicina general', detalle: '' };
const pediatria: Especialidad = { id: 'e3', nombre: 'Pediatría', detalle: '' };
const centro: Sede = { id: 's2', nombre: 'Sede Centro', direccion: 'Carrera 7 # 22-15' };
const norte: Sede = { id: 's1', nombre: 'Sede Norte', direccion: 'Calle 140 # 12-30' };
const horario: Horario = { id: 'h1', inicio: '2026-12-04T09:20:00', profesional: 'Dra. Gómez' };

describe('CitasModel', () => {
  let modelo: CitasModel;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CitasModel] });
    modelo = TestBed.inject(CitasModel);
  });

  it('empieza vacío y solo permite el primer paso', () => {
    expect(modelo.pasoMaximo()).toBe('especialidad');
    expect(modelo.puedeEntrar('especialidad')).toBe(true);
    expect(modelo.puedeEntrar('sede')).toBe(false);
    expect(modelo.borradorCompleto()).toBeNull();
  });

  it('habilita cada paso a medida que el borrador se completa', () => {
    modelo.elegirEspecialidad(general);
    expect(modelo.pasoMaximo()).toBe('sede');
    modelo.elegirSede(centro);
    expect(modelo.pasoMaximo()).toBe('horario');
    modelo.elegirHorario(horario);
    expect(modelo.pasoMaximo()).toBe('confirmar');
    expect(modelo.borradorCompleto()).toEqual({ especialidad: general, sede: centro, horario });
  });

  it('cambiar la especialidad invalida la sede y el horario', () => {
    modelo.elegirEspecialidad(general);
    modelo.elegirSede(centro);
    modelo.elegirHorario(horario);

    modelo.elegirEspecialidad(pediatria);

    expect(modelo.sede()).toBeNull();
    expect(modelo.horario()).toBeNull();
    expect(modelo.puedeEntrar('confirmar')).toBe(false);
  });

  it('cambiar la sede invalida solo el horario', () => {
    modelo.elegirEspecialidad(general);
    modelo.elegirSede(centro);
    modelo.elegirHorario(horario);

    modelo.elegirSede(norte);

    expect(modelo.especialidad()).toEqual(general);
    expect(modelo.horario()).toBeNull();
  });

  it('volver a elegir la misma opción conserva lo ya avanzado', () => {
    modelo.elegirEspecialidad(general);
    modelo.elegirSede(centro);
    modelo.elegirEspecialidad(general);
    expect(modelo.sede()).toEqual(centro);
  });

  it('rechaza una sede o un horario si falta el paso previo', () => {
    modelo.elegirSede(centro);
    modelo.elegirHorario(horario);
    expect(modelo.sede()).toBeNull();
    expect(modelo.horario()).toBeNull();
  });

  it('registra el ciclo de envío y se reinicia', () => {
    modelo.iniciarEnvio();
    expect(modelo.envio()).toBe('enviando');
    modelo.fallarEnvio('Sin conexión');
    expect(modelo.envio()).toBe('error');
    expect(modelo.errorEnvio()).toBe('Sin conexión');
    modelo.reiniciar();
    expect(modelo.envio()).toBe('inactivo');
    expect(modelo.errorEnvio()).toBeNull();
  });
});
