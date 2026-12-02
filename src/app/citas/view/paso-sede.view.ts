import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { UiBarraAccion } from '../../ui/barra-accion';
import { Opcion, UiListaOpciones } from '../../ui/lista-opciones';
import { UiRecurso, estadoDe } from '../../ui/recurso';
import { CitasController } from '../controller/citas.controller';
import { CitasDatos } from '../model/citas.datos';
import { CitasModel } from '../model/citas.model';

@Component({
  selector: 'app-paso-sede',
  imports: [UiRecurso, UiListaOpciones, UiBarraAccion],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>¿En qué sede?</h1>
    <ui-recurso
      [estado]="estado()"
      mensajeVacio="Ninguna sede atiende esta especialidad por ahora."
      (reintentar)="controlador.recargar('sedes')"
    >
      <ui-lista-opciones
        nombre="sede"
        leyenda="Sedes disponibles"
        [opciones]="opciones()"
        [seleccion]="modelo.sede()?.id ?? null"
        (elegir)="controlador.elegirSede($event)"
      />
    </ui-recurso>
    <ui-barra-accion
      etiqueta="Continuar"
      [deshabilitado]="!modelo.sede()"
      (accion)="controlador.continuar('sede')"
    />
  `,
})
export class PasoSedeView {
  protected readonly controlador = inject(CitasController);
  protected readonly modelo = inject(CitasModel);
  private readonly datos = inject(CitasDatos);

  protected readonly estado = computed(() => estadoDe(this.datos.sedes));
  protected readonly opciones = computed<Opcion[]>(() =>
    (this.datos.sedes.hasValue() ? this.datos.sedes.value() : []).map((s) => ({
      id: s.id,
      titulo: s.nombre,
      detalle: s.direccion,
    })),
  );
}
