import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  BmbHomeCardComponent,
  BmbItemDefaultComponent,
  BmbSimpleTextComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbActionHeader,
} from 'ui-angular';

@Component({
  selector: 'app-button-icons-sobrecarga-example',
  imports: [
    BmbHomeCardComponent,
    BmbItemDefaultComponent,
    BmbSimpleTextComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bmb-home-card
      componentTitle="Asistencia"
      subtitle="Grupo 301"
      icon="fact_check"
      bgIconAppearance="green-light"
      [actionHeaders]="actions"
      [showRightButton]="false"
    >
      <div bmbVerticalLayout gapSize="s">
        @for (row of attendance; track row.label) {
          <bmb-item-default
            bmbVerticalLayoutItem
            [label]="row.label"
            [value]="row.value"
          />
        }
        @if (lastAction(); as action) {
          <bmb-simple-text
            bmbVerticalLayoutItem
            [text]="'Última acción: ' + action"
            color="general-contrasts-60"
          />
        }
      </div>
    </bmb-home-card>
  `,
})
export class ButtonIconsSobrecargaExample {
  readonly lastAction = signal<string | null>(null);

  readonly actions: IBmbActionHeader[] = [
    {
      icon: 'refresh',
      tooltipText: 'Actualizar',
      action: () => this.lastAction.set('Actualizar'),
    },
    {
      icon: 'filter_list',
      tooltipText: 'Filtrar',
      action: () => this.lastAction.set('Filtrar'),
    },
    {
      icon: 'download',
      tooltipText: 'Exportar',
      action: () => this.lastAction.set('Exportar'),
    },
    {
      icon: 'share',
      tooltipText: 'Compartir',
      action: () => this.lastAction.set('Compartir'),
    },
    {
      icon: 'settings',
      tooltipText: 'Configurar',
      action: () => this.lastAction.set('Configurar'),
    },
    {
      icon: 'delete',
      tooltipText: 'Eliminar reporte',
      action: () => this.lastAction.set('Eliminar reporte'),
    },
  ];

  readonly attendance = [
    { label: 'Asistencias', value: '28' },
    { label: 'Retardos', value: '3' },
    { label: 'Faltas', value: '1' },
  ];
}
