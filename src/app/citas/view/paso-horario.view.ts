import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { formatearFechaHora } from '../../core/util/fechas';
import { UiBarraAccion } from '../../ui/barra-accion';
import { Opcion, UiListaOpciones } from '../../ui/lista-opciones';
import { UiRecurso, estadoDe } from '../../ui/recurso';
import { CitasController } from '../controller/citas.controller';
import { CitasDatos } from '../model/citas.datos';
import { CitasModel } from '../model/citas.model';

@Component({
  selector: 'app-paso-horario',
  imports: [UiRecurso, UiListaOpciones, UiBarraAccion],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>¿Qué horario prefieres?</h1>
    <ui-recurso
      [estado]="estado()"
      mensajeVacio="No hay horarios disponibles en esta sede. Vuelve atrás y elige otra."
      (reintentar)="controlador.recargar('horarios')"
    >
      <ui-lista-opciones
        nombre="horario"
        leyenda="Horarios disponibles"
        [opciones]="opciones()"
        [seleccion]="modelo.horario()?.id ?? null"
        (elegir)="controlador.elegirHorario($event)"
      />
    </ui-recurso>
    <ui-barra-accion
      etiqueta="Continuar"
      [deshabilitado]="!modelo.horario()"
      (accion)="controlador.continuar('horario')"
    />
  `,
})
export class PasoHorarioView {
  protected readonly controlador = inject(CitasController);
  protected readonly modelo = inject(CitasModel);
  private readonly datos = inject(CitasDatos);

  protected readonly estado = computed(() => estadoDe(this.datos.horarios));
  protected readonly opciones = computed<Opcion[]>(() =>
    (this.datos.horarios.hasValue() ? this.datos.horarios.value() : []).map((h) => ({
      id: h.id,
      titulo: formatearFechaHora(h.inicio),
      detalle: h.profesional,
    })),
  );
}
