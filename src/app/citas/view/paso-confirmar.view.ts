import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SesionModel } from '../../core/model/sesion.model';
import { formatearFechaHora } from '../../core/util/fechas';
import { UiBarraAccion } from '../../ui/barra-accion';
import { CitasController } from '../controller/citas.controller';
import { CitasModel } from '../model/citas.model';

@Component({
  selector: 'app-paso-confirmar',
  imports: [UiBarraAccion],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Revisa y confirma</h1>
    <div aria-live="assertive">
      @if (modelo.errorEnvio(); as error) {
        <p class="aviso aviso--error"><span aria-hidden="true">⚠</span> {{ error }}</p>
      }
    </div>
    @if (modelo.borradorCompleto(); as borrador) {
      <dl class="tarjeta ficha">
        <div>
          <dt>Paciente</dt>
          <dd>{{ sesion.personaActiva().nombre }}</dd>
        </div>
        <div>
          <dt>Especialidad</dt>
          <dd>{{ borrador.especialidad.nombre }}</dd>
        </div>
        <div>
          <dt>Sede</dt>
          <dd>{{ borrador.sede.nombre }} · {{ borrador.sede.direccion }}</dd>
        </div>
        <div>
          <dt>Fecha y hora</dt>
          <dd>{{ fecha(borrador.horario.inicio) }}</dd>
        </div>
        <div>
          <dt>Profesional</dt>
          <dd>{{ borrador.horario.profesional }}</dd>
        </div>
      </dl>
    }

    <ui-barra-accion
      [etiqueta]="modelo.envio() === 'enviando' ? 'Confirmando…' : 'Confirmar cita'"
      [deshabilitado]="modelo.envio() === 'enviando'"
      (accion)="controlador.confirmar()"
    />
  `,
})
export class PasoConfirmarView {
  protected readonly controlador = inject(CitasController);
  protected readonly modelo = inject(CitasModel);
  protected readonly sesion = inject(SesionModel);
  protected fecha = formatearFechaHora;
}
