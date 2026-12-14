import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import {
  BmbHomeCardComponent,
  BmbItemDefaultComponent,
  BmbMultiDotPaginatorComponent,
  BmbMultiDotPaginatorItemComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbColor,
} from 'ui-angular';

interface QuickViewRow {
  label: string;
  value: string;
}

interface QuickViewCard {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: IBmbColor;
  summary: QuickViewRow[];
  detail: QuickViewRow[];
}

@Component({
  selector: 'app-navegacion-contextual-columnas-example',
  imports: [
    BmbHomeCardComponent,
    BmbItemDefaultComponent,
    BmbMultiDotPaginatorComponent,
    BmbMultiDotPaginatorItemComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  host: { class: 'bmb_template-single-home-card-fill' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div bmbVerticalLayout layoutHeight="100%">
      @if (expandedCard(); as card) {
        <bmb-home-card
          bmbVerticalLayoutItem
          [rowGrow]="1"
          [componentTitle]="card.title"
          [subtitle]="card.subtitle"
          [icon]="card.icon"
          [bgIconAppearance]="card.color"
          leftIcon="chevron_left"
          [isExpanded]="true"
          [showRightButton]="true"
          (onBack)="collapse()"
          (onExpandClick)="collapse()"
        >
          <div bmbVerticalLayout gapSize="s">
            @for (row of card.detail; track row.label) {
              <bmb-item-default
                bmbVerticalLayoutItem
                [label]="row.label"
                [value]="row.value"
              />
            }
          </div>
        </bmb-home-card>
      } @else {
        <bmb-multi-dot-paginator
          class="bmb_template-single-home-card-fill-desktop"
          componentTitle="Hola, Ana"
          subtitle="Tu resumen del día."
          [(selectedIndex)]="selectedColumn"
        >
          @for (card of cards; track card.id) {
            <bmb-multi-dot-paginator-item>
              <div bmbVerticalLayout layoutHeight="100%">
                <bmb-home-card
                  bmbVerticalLayoutItem
                  [rowGrow]="1"
                  [componentTitle]="card.title"
                  [subtitle]="card.subtitle"
                  [icon]="card.icon"
                  [bgIconAppearance]="card.color"
                  [showRightButton]="true"
                  (onExpandClick)="expand(card.id)"
                >
                  <div bmbVerticalLayout gapSize="s">
                    @for (row of card.summary; track row.label) {
                      <bmb-item-default
                        bmbVerticalLayoutItem
                        [label]="row.label"
                        [value]="row.value"
                      />
                    }
                  </div>
                </bmb-home-card>
              </div>
            </bmb-multi-dot-paginator-item>
          }
        </bmb-multi-dot-paginator>
      }
    </div>
  `,
})
export class NavegacionContextualColumnasExample {
  readonly cards: QuickViewCard[] = [
    {
      id: 'horario',
      title: 'Mi horario',
      subtitle: 'Hoy',
      icon: 'calendar_today',
      color: 'blue-primary',
      summary: [
        { label: 'Química', value: '10:00' },
        { label: 'Cálculo', value: '12:00' },
      ],
      detail: [
        { label: 'Química · Aulas IV 407', value: '10:00 – 11:30' },
        { label: 'Cálculo · Aulas II 210', value: '12:00 – 13:30' },
        { label: 'Ética · CEDES 906', value: '15:00 – 16:30' },
        { label: 'Laboratorio · Aulas VII 334', value: '17:00 – 19:00' },
      ],
    },
    {
      id: 'calificaciones',
      title: 'Calificaciones',
      subtitle: 'Periodo actual',
      icon: 'school',
      color: 'green-light',
      summary: [
        { label: 'Promedio', value: '92' },
        { label: 'Materias', value: '5' },
      ],
      detail: [
        { label: 'Química', value: '95' },
        { label: 'Cálculo', value: '88' },
        { label: 'Ética', value: '97' },
        { label: 'Laboratorio', value: '90' },
        { label: 'Inglés', value: '91' },
      ],
    },
    {
      id: 'pagos',
      title: 'Pagos',
      subtitle: 'Colegiatura',
      icon: 'payments',
      color: 'red-primary',
      summary: [
        { label: 'Saldo pendiente', value: '$12,500' },
        { label: 'Fecha límite', value: '15 dic' },
      ],
      detail: [
        { label: 'Colegiatura diciembre', value: '$12,500' },
        { label: 'Colegiatura noviembre', value: 'Pagado' },
        { label: 'Colegiatura octubre', value: 'Pagado' },
      ],
    },
  ];

  readonly selectedColumn = signal(0);
  private readonly expandedId = signal<string | null>(null);

  readonly expandedCard = computed(() =>
    this.cards.find((card) => card.id === this.expandedId()),
  );

  expand(id: string): void {
    this.expandedId.set(id);
  }

  collapse(): void {
    this.expandedId.set(null);
  }
}
