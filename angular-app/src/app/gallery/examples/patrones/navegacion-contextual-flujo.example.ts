import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import {
  BmbHomeCardComponent,
  BmbInteractiveItemChevronComponent,
  BmbItemDefaultComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';

interface Procedure {
  id: string;
  title: string;
  status: string;
  steps: { label: string; value: string }[];
}

@Component({
  selector: 'app-navegacion-contextual-flujo-example',
  imports: [
    BmbHomeCardComponent,
    BmbInteractiveItemChevronComponent,
    BmbItemDefaultComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  host: { class: 'bmb_template-single-home-card-fill' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div bmbVerticalLayout layoutHeight="100%">
      @if (selected(); as procedure) {
        <bmb-home-card
          bmbVerticalLayoutItem
          [rowGrow]="1"
          [componentTitle]="procedure.title"
          [subtitle]="procedure.status"
          icon="description"
          bgIconAppearance="blue-primary"
          leftIcon="chevron_left"
          [showRightButton]="false"
          (onBack)="selectedId.set(null)"
        >
          <div bmbVerticalLayout gapSize="s">
            @for (step of procedure.steps; track step.label) {
              <bmb-item-default
                bmbVerticalLayoutItem
                [label]="step.label"
                [value]="step.value"
              />
            }
          </div>
        </bmb-home-card>
      } @else {
        <bmb-home-card
          bmbVerticalLayoutItem
          [rowGrow]="1"
          componentTitle="Trámites"
          subtitle="Servicios escolares"
          icon="description"
          bgIconAppearance="blue-primary"
          [showRightButton]="false"
        >
          <div bmbVerticalLayout gapSize="s">
            @for (procedure of procedures; track procedure.id) {
              <bmb-interactive-item-chevron
                bmbVerticalLayoutItem
                [itemTitle]="procedure.title"
                [itemSubtitle]="procedure.status"
                (getActionClick)="selectedId.set(procedure.id)"
              />
            }
          </div>
        </bmb-home-card>
      }
    </div>
  `,
})
export class NavegacionContextualFlujoExample {
  readonly procedures: Procedure[] = [
    {
      id: 'constancia',
      title: 'Constancia de estudios',
      status: 'En proceso',
      steps: [
        { label: 'Solicitud enviada', value: '02 dic' },
        { label: 'Revisión de documentos', value: 'En curso' },
        { label: 'Entrega digital', value: 'Pendiente' },
      ],
    },
    {
      id: 'baja',
      title: 'Baja de materia',
      status: 'Completado',
      steps: [
        { label: 'Solicitud enviada', value: '20 nov' },
        { label: 'Aprobación del director', value: '22 nov' },
        { label: 'Actualización de horario', value: '23 nov' },
      ],
    },
    {
      id: 'credencial',
      title: 'Reposición de credencial',
      status: 'Pendiente de pago',
      steps: [
        { label: 'Solicitud enviada', value: '05 dic' },
        { label: 'Pago de reposición', value: 'Pendiente' },
      ],
    },
  ];

  readonly selectedId = signal<string | null>(null);

  readonly selected = computed(() =>
    this.procedures.find((procedure) => procedure.id === this.selectedId()),
  );
}
