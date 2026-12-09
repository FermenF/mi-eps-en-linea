import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { Cita, Especialidad, Horario, Sede } from '../model/cita';
import { CitasDatos } from '../model/citas.datos';
import { CitasModel } from '../model/citas.model';
import { CitasRepository } from '../model/citas.repository';
import { CitasController } from './citas.controller';

const general: Especialidad = { id: 'e1', nombre: 'Medicina general', detalle: '' };
const centro: Sede = { id: 's2', nombre: 'Sede Centro', direccion: 'Carrera 7 # 22-15' };
const horario: Horario = { id: 'h1', inicio: '2099-01-10T09:20:00', profesional: 'Dra. Gómez' };
const citaCreada: Cita = {
  id: 'c9',
  personaId: 'p1',
  especialidad: 'Medicina general',
  sede: 'Sede Centro',
  direccion: 'Carrera 7 # 22-15',
  profesional: 'Dra. Gómez',
  inicio: horario.inicio,
  estado: 'programada',
};

const recurso = <T>(valor: T[]) => ({
  status: () => 'resolved' as const,
  hasValue: () => true,
  value: () => valor,
  reload: vi.fn(),
});

describe('CitasController', () => {
  let controlador: CitasController;
  let modelo: CitasModel;
  let datos: {
    citas: ReturnType<typeof recurso<Cita>>;
    especialidades: ReturnType<typeof recurso<Especialidad>>;
    sedes: ReturnType<typeof recurso<Sede>>;
    horarios: ReturnType<typeof recurso<Horario>>;
  };
  let repositorio: { crear: ReturnType<typeof vi.fn>; cancelar: ReturnType<typeof vi.fn> };
  let router: { navigate: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    datos = {
      citas: recurso<Cita>([]),
      especialidades: recurso([general]),
      sedes: recurso([centro]),
      horarios: recurso([horario]),
    };
    repositorio = { crear: vi.fn(), cancelar: vi.fn() };
    router = { navigate: vi.fn().mockResolvedValue(true) };

    TestBed.configureTestingModule({
      providers: [
        CitasController,
        CitasModel,
        { provide: CitasDatos, useValue: datos },
        { provide: CitasRepository, useValue: repositorio },
        { provide: Router, useValue: router },
      ],
    });
    controlador = TestBed.inject(CitasController);
    modelo = TestBed.inject(CitasModel);
  });

  const completarBorrador = () => {
    controlador.elegirEspecialidad('e1');
    controlador.elegirSede('s2');
    controlador.elegirHorario('h1');
  };

  it('iniciar el agendamiento limpia el borrador y abre el primer paso', () => {
    controlador.elegirEspecialidad('e1');
    controlador.iniciarAgendamiento();
    expect(modelo.especialidad()).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/citas/agendar', 'especialidad']);
  });

  it('traduce el identificador que emite la vista en una entidad del modelo', () => {
    controlador.elegirEspecialidad('e1');
    expect(modelo.especialidad()).toEqual(general);
  });

  it('ignora un identificador que no existe en los datos', () => {
    controlador.elegirEspecialidad('no-existe');
    expect(modelo.especialidad()).toBeNull();
  });

  it('no avanza si el paso actual está incompleto', () => {
    controlador.continuar('especialidad');
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('avanza al paso siguiente cuando el modelo lo permite', () => {
    controlador.elegirEspecialidad('e1');
    controlador.continuar('especialidad');
    expect(router.navigate).toHaveBeenCalledWith(['/citas/agendar', 'sede']);
  });

  it('volver desde el primer paso abandona el flujo y limpia el borrador', () => {
    controlador.elegirEspecialidad('e1');
    controlador.volver('especialidad');
    expect(modelo.especialidad()).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/citas']);
  });

  it('al confirmar crea la cita, limpia el borrador, recarga y navega', async () => {
    completarBorrador();
    repositorio.crear.mockReturnValue(of(citaCreada));

    await controlador.confirmar();

    expect(repositorio.crear).toHaveBeenCalledWith({ personaId: 'p1', horarioId: 'h1' });
    expect(modelo.borradorCompleto()).toBeNull();
    expect(datos.citas.reload).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/citas'], {
      queryParams: { confirmada: 'c9' },
    });
  });

  it('si la confirmación falla conserva el borrador y expone el error', async () => {
    completarBorrador();
    repositorio.crear.mockReturnValue(throwError(() => new Error('503')));

    await controlador.confirmar();

    expect(modelo.envio()).toBe('error');
    expect(modelo.errorEnvio()).toContain('No pudimos confirmar');
    expect(modelo.borradorCompleto()).not.toBeNull();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('no confirma con el borrador incompleto', async () => {
    controlador.elegirEspecialidad('e1');
    await controlador.confirmar();
    expect(repositorio.crear).not.toHaveBeenCalled();
  });

  it('cancela una cita con más de 24 horas de anticipación', async () => {
    repositorio.cancelar.mockReturnValue(of(undefined));
    await controlador.cancelarCita(citaCreada);
    expect(repositorio.cancelar).toHaveBeenCalledWith('c9');
    expect(datos.citas.reload).toHaveBeenCalled();
    expect(modelo.cancelandoId()).toBeNull();
  });

  it('no llama a la API si la regla de 24 horas impide cancelar', async () => {
    const enDosHoras = new Date(Date.now() + 2 * 3_600_000).toISOString();
    await controlador.cancelarCita({ ...citaCreada, inicio: enDosHoras });
    expect(repositorio.cancelar).not.toHaveBeenCalled();
  });
});
