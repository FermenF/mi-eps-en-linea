import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, of, throwError, timer } from 'rxjs';
import { delay, switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ApiSimuladaConfig {
  readonly fallar = signal(false);
  readonly latenciaMs = 600;
}

interface CitaDb {
  id: string;
  personaId: string;
  especialidad: string;
  sede: string;
  direccion: string;
  profesional: string;
  inicio: string;
  estado: 'programada' | 'cancelada';
}

interface HorarioDb {
  id: string;
  inicio: string;
  profesional: string;
}

const HORA = 60 * 60 * 1000;

const especialidades = [
  { id: 'e1', nombre: 'Medicina general', detalle: 'Consulta de primera vez o control' },
  { id: 'e2', nombre: 'Odontología', detalle: 'Valoración e higiene oral' },
  { id: 'e3', nombre: 'Pediatría', detalle: 'Menores de 18 años' },
  { id: 'e4', nombre: 'Optometría', detalle: 'Examen visual' },
  { id: 'e5', nombre: 'Psicología', detalle: 'Orientación y seguimiento' },
];

const sedes = [
  { id: 's1', nombre: 'Sede Norte', direccion: 'Calle 140 # 12-30', especialidades: ['e1', 'e3', 'e5'] },
  { id: 's2', nombre: 'Sede Centro', direccion: 'Carrera 7 # 22-15', especialidades: ['e1', 'e2', 'e4', 'e5'] },
  { id: 's3', nombre: 'Sede Sur', direccion: 'Avenida 1 de Mayo # 30-40', especialidades: ['e1', 'e2', 'e3', 'e4'] },
];

const profesionales: Record<string, string[]> = {
  e1: ['Dra. Laura Gómez', 'Dr. Andrés Ruiz'],
  e2: ['Dra. Paula Marín', 'Dr. Camilo Ortiz'],
  e3: ['Dra. Sofía Vargas', 'Dr. Julián Peña'],
  e4: ['Dr. Felipe Castro', 'Dra. Diana Rojas'],
  e5: ['Dra. Marcela León', 'Dr. Iván Torres'],
};

const franjas = [
  [8, 0],
  [9, 20],
  [10, 40],
  [14, 0],
  [15, 20],
];

function diaHabil(desde: Date, saltos: number): Date {
  const d = new Date(desde);
  let restantes = saltos;
  while (restantes > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) restantes--;
  }
  return d;
}

function aLas(dia: Date, hora: number, minuto: number): string {
  const d = new Date(dia);
  d.setHours(hora, minuto, 0, 0);
  return d.toISOString();
}

const ahora = new Date();

const citas: CitaDb[] = [
  {
    id: 'c1',
    personaId: 'p1',
    especialidad: 'Medicina general',
    sede: 'Sede Centro',
    direccion: 'Carrera 7 # 22-15',
    profesional: 'Dra. Laura Gómez',
    inicio: aLas(diaHabil(ahora, 3), 9, 20),
    estado: 'programada',
  },
  {
    id: 'c2',
    personaId: 'p3',
    especialidad: 'Optometría',
    sede: 'Sede Sur',
    direccion: 'Avenida 1 de Mayo # 30-40',
    profesional: 'Dr. Felipe Castro',
    inicio: new Date(ahora.getTime() + 5 * HORA).toISOString(),
    estado: 'programada',
  },
];

const autorizaciones = [
  {
    id: 'a1',
    personaId: 'p1',
    servicio: 'Radiografía de tórax',
    prestador: 'Centro de Imágenes del Norte',
    numero: '482019370256',
    estado: 'aprobada',
    vence: aLas(diaHabil(ahora, 20), 23, 59),
  },
  {
    id: 'a2',
    personaId: 'p1',
    servicio: 'Resonancia de rodilla',
    prestador: 'Por asignar',
    numero: null,
    estado: 'pendiente',
    vence: null,
  },
  {
    id: 'a3',
    personaId: 'p3',
    servicio: 'Terapia física (10 sesiones)',
    prestador: 'IPS Rehabilitar',
    numero: '730155248891',
    estado: 'aprobada',
    vence: aLas(diaHabil(ahora, 12), 23, 59),
  },
  {
    id: 'a4',
    personaId: 'p3',
    servicio: 'Audífono bilateral',
    prestador: 'No aplica',
    numero: null,
    estado: 'negada',
    vence: null,
    motivo: 'Falta la orden del especialista. Puedes radicarla de nuevo.',
  },
];

const horariosPorClave = new Map<string, HorarioDb[]>();
const horariosPorId = new Map<string, HorarioDb & { sedeId: string; especialidadId: string }>();
let consecutivo = 3;

function horariosDe(sedeId: string, especialidadId: string): HorarioDb[] {
  const clave = `${sedeId}|${especialidadId}`;
  if (!horariosPorClave.has(clave)) {
    const semilla = Number(sedeId.slice(1)) + Number(especialidadId.slice(1));
    const lista: HorarioDb[] = [];
    for (let dia = 2; dia <= 4; dia++) {
      for (let k = 0; k < 2; k++) {
        const [h, m] = franjas[(semilla + dia + k * 2) % franjas.length];
        const horario = {
          id: `h-${sedeId}-${especialidadId}-${dia}-${k}`,
          inicio: aLas(diaHabil(ahora, dia), h, m),
          profesional: profesionales[especialidadId][(semilla + dia + k) % 2],
        };
        lista.push(horario);
        horariosPorId.set(horario.id, { ...horario, sedeId, especialidadId });
      }
    }
    lista.sort((a, b) => a.inicio.localeCompare(b.inicio));
    horariosPorClave.set(clave, lista);
  }
  return horariosPorClave.get(clave)!;
}

function responder(req: HttpRequest<unknown>): { status: number; body: unknown } {
  const url = new URL(req.url, 'http://local');
  const ruta = url.pathname.replace(/^\/api/, '');
  const q = url.searchParams;

  if (req.method === 'GET' && ruta === '/especialidades') {
    return { status: 200, body: especialidades };
  }
  if (req.method === 'GET' && ruta === '/sedes') {
    const esp = q.get('especialidad') ?? '';
    return {
      status: 200,
      body: sedes
        .filter((s) => s.especialidades.includes(esp))
        .map(({ id, nombre, direccion }) => ({ id, nombre, direccion })),
    };
  }
  if (req.method === 'GET' && ruta === '/horarios') {
    return { status: 200, body: horariosDe(q.get('sede') ?? '', q.get('especialidad') ?? '') };
  }
  if (req.method === 'GET' && ruta === '/citas') {
    const persona = q.get('persona');
    return {
      status: 200,
      body: citas
        .filter((c) => c.personaId === persona && c.estado === 'programada')
        .sort((a, b) => a.inicio.localeCompare(b.inicio)),
    };
  }
  if (req.method === 'POST' && ruta === '/citas') {
    const { personaId, horarioId } = req.body as { personaId: string; horarioId: string };
    const horario = horariosPorId.get(horarioId);
    if (!horario) return { status: 409, body: { mensaje: 'El horario ya no está disponible.' } };
    const sede = sedes.find((s) => s.id === horario.sedeId)!;
    const cita: CitaDb = {
      id: `c${consecutivo++}`,
      personaId,
      especialidad: especialidades.find((e) => e.id === horario.especialidadId)!.nombre,
      sede: sede.nombre,
      direccion: sede.direccion,
      profesional: horario.profesional,
      inicio: horario.inicio,
      estado: 'programada',
    };
    citas.push(cita);
    horariosPorId.delete(horarioId);
    const clave = `${horario.sedeId}|${horario.especialidadId}`;
    horariosPorClave.set(
      clave,
      horariosPorClave.get(clave)!.filter((h) => h.id !== horarioId),
    );
    return { status: 201, body: cita };
  }
  const borrar = ruta.match(/^\/citas\/([\w-]+)$/);
  if (req.method === 'DELETE' && borrar) {
    const cita = citas.find((c) => c.id === borrar[1]);
    if (!cita) return { status: 404, body: { mensaje: 'La cita no existe.' } };
    cita.estado = 'cancelada';
    return { status: 204, body: null };
  }
  if (req.method === 'GET' && ruta === '/autorizaciones') {
    const persona = q.get('persona');
    return { status: 200, body: autorizaciones.filter((a) => a.personaId === persona) };
  }
  return { status: 404, body: { mensaje: 'Recurso no encontrado.' } };
}

export const apiSimuladaInterceptor: HttpInterceptorFn = (req, next): Observable<any> => {
  if (!req.url.startsWith('/api/')) return next(req);
  const config = inject(ApiSimuladaConfig);

  if (config.fallar()) {
    return timer(config.latenciaMs).pipe(
      switchMap(() =>
        throwError(
          () => new HttpErrorResponse({ status: 503, statusText: 'Sin conexión', url: req.url }),
        ),
      ),
    );
  }

  const { status, body } = responder(req);
  if (status >= 400) {
    return timer(config.latenciaMs).pipe(
      switchMap(() => throwError(() => new HttpErrorResponse({ status, error: body, url: req.url }))),
    );
  }
  return of(new HttpResponse({ status, body })).pipe(delay(config.latenciaMs));
};
