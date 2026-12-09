import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Cita, SolicitudCita } from './cita';

@Injectable()
export class CitasRepository {
  private readonly http = inject(HttpClient);

  crear(solicitud: SolicitudCita): Observable<Cita> {
    return this.http.post<Cita>('/api/citas', solicitud);
  }

  cancelar(id: string): Observable<void> {
    return this.http.delete<void>(`/api/citas/${id}`);
  }
}
