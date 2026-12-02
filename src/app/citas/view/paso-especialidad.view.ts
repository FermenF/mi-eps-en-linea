import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { UiBarraAccion } from '../../ui/barra-accion';
import { Opcion, UiListaOpciones } from '../../ui/lista-opciones';
import { UiRecurso, estadoDe } from '../../ui/recurso';
import { CitasController } from '../controller/citas.controller';
import { CitasDatos } from '../model/citas.datos';
import { CitasModel } from '../model/citas.model';

@Component({
  selector: 'app-paso-especialidad',
  imports: [UiRecurso, UiListaOpciones, UiBarraAccion],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>¿Qué especialidad necesitas?</h1>
    <ui-recurso [estado]="estado()" (reintentar)="controlador.recargar('especialidades')">
      <ui-lista-opciones
        nombre="especialidad"
        leyenda="Especialidades disponibles"
        [opciones]="opciones()"
        [seleccion]="modelo.especialidad()?.id ?? null"
        (elegir)="controlador.elegirEspecialidad($event)"
      />
    </ui-recurso>
    <ui-barra-accion
      etiqueta="Continuar"
      [deshabilitado]="!modelo.especialidad()"
      (accion)="controlador.continuar('especialidad')"
    />
  `,
})
export class PasoEspecialidadView {
  protected readonly controlador = inject(CitasController);
  protected readonly modelo = inject(CitasModel);
  private readonly datos = inject(CitasDatos);

  protected readonly estado = computed(() => estadoDe(this.datos.especialidades));
  protected readonly opciones = computed<Opcion[]>(() =>
    (this.datos.especialidades.hasValue() ? this.datos.especialidades.value() : []).map((e) => ({
      id: e.id,
      titulo: e.nombre,
      detalle: e.detalle,
    })),
  );
}
