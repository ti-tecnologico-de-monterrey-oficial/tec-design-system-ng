import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import {
  BmbBadgeComponent,
  BmbHomeCardComponent,
  BmbInteractiveIconComponent,
  BmbItemDefaultComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbProgressBarComponent,
  BmbSimpleTextComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';

interface ProcessStep {
  label: string;
  value: string;
}

@Component({
  selector: 'app-quick-view-bento-example',
  imports: [
    BmbBadgeComponent,
    BmbHomeCardComponent,
    BmbInteractiveIconComponent,
    BmbItemDefaultComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbProgressBarComponent,
    BmbSimpleTextComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isExpanded()) {
      <bmb-home-card
        componentTitle="Inscripción"
        subtitle="Periodo agosto – diciembre"
        icon="how_to_reg"
        bgIconAppearance="blue-primary"
        leftIcon="chevron_left"
        [isExpanded]="true"
        [showRightButton]="true"
        (onBack)="isExpanded.set(false)"
        (onExpandClick)="isExpanded.set(false)"
      >
        <div bmbVerticalLayout gapSize="s">
          @for (step of steps; track step.label) {
            <bmb-item-default
              bmbVerticalLayoutItem
              [label]="step.label"
              [value]="step.value"
            />
          }
        </div>
      </bmb-home-card>
    } @else {
      <div bmbLayout margin="none" gapSize="m" alignItems="stretch">
        <div bmbLayoutItem [colSm]="4" [colLg]="6" [colXl]="6">
          <div bmbVerticalLayout layoutHeight="100%">
            <bmb-home-card
              bmbVerticalLayoutItem
              [rowGrow]="1"
              componentTitle="Inscripción"
              subtitle="Periodo agosto – diciembre"
              icon="how_to_reg"
              bgIconAppearance="blue-primary"
              [showRightButton]="true"
              (onExpandClick)="isExpanded.set(true)"
            >
              <div bmbVerticalLayout gapSize="m">
                <div bmbVerticalLayoutItem>
                  <bmb-badge appearance="info" text="En proceso" />
                </div>
                <bmb-simple-text
                  bmbVerticalLayoutItem
                  [text]="currentStepLabel()"
                />
                <bmb-progress-bar
                  bmbVerticalLayoutItem
                  type="counter"
                  [counter]="completedSteps()"
                  [totalCount]="steps.length"
                />
              </div>
            </bmb-home-card>
          </div>
        </div>
        <div bmbLayoutItem [colSm]="4" [colLg]="6" [colXl]="6">
          <div bmbVerticalLayout layoutHeight="100%">
            <bmb-home-card
              bmbVerticalLayoutItem
              [rowGrow]="1"
              componentTitle="Accesos rápidos"
              subtitle="Servicios"
              icon="apps"
              bgIconAppearance="green-light"
              [showRightButton]="false"
            >
              <nav
                bmbLayout
                margin="none"
                gapSize="l"
                justify="spaceAround"
                aria-label="Accesos rápidos"
              >
                <bmb-interactive-icon
                  icon="payments"
                  appearance="red"
                  componentTitle="Pagos"
                />
                <bmb-interactive-icon
                  icon="local_library"
                  appearance="blue"
                  componentTitle="Biblioteca"
                />
                <bmb-interactive-icon
                  icon="badge"
                  appearance="purple"
                  componentTitle="Credencial"
                />
              </nav>
            </bmb-home-card>
          </div>
        </div>
      </div>
    }
  `,
})
export class QuickViewBentoExample {
  readonly steps: ProcessStep[] = [
    { label: 'Pago de inscripción', value: 'Completado' },
    { label: 'Actualización de datos', value: 'Completado' },
    { label: 'Selección de horario', value: 'En curso' },
    { label: 'Confirmación de materias', value: 'Pendiente' },
    { label: 'Credencial digital', value: 'Pendiente' },
  ];

  readonly isExpanded = signal(false);

  readonly completedSteps = computed(
    () => this.steps.filter((step) => step.value === 'Completado').length,
  );

  readonly currentStepLabel = computed(() => {
    const current = this.steps[this.completedSteps()];
    return `Paso ${this.completedSteps() + 1} de ${this.steps.length}: ${current?.label ?? ''}`;
  });
}
