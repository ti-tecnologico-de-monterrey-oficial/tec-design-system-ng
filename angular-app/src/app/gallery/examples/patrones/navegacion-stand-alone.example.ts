import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import {
  BmbHomeCardComponent,
  BmbItemDefaultComponent,
  BmbSidebarComponent,
  BmbTitleContentComponent,
  BmbTopBarComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbColor,
  type SidebarElement,
} from 'ui-angular';

interface SiteSection {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: IBmbColor;
  rows: { label: string; value: string }[];
}

@Component({
  selector: 'app-navegacion-stand-alone-example',
  imports: [
    BmbHomeCardComponent,
    BmbItemDefaultComponent,
    BmbSidebarComponent,
    BmbTitleContentComponent,
    BmbTopBarComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bmb_template-single-home-card">
      <bmb-top-bar
        [userInformation]="user"
        lang="es"
        [mitec]="true"
        appName="Servicios escolares"
      />
      <main
        class="bmb_template-single-home-card-main bmb_template-single-home-card-main-fit"
      >
        <div
          class="bmb_template-single-home-card-fill bmb_template-single-home-card-centered"
        >
          <div bmbVerticalLayout layoutHeight="100%" gapSize="l">
            <bmb-title-content
              bmbVerticalLayoutItem
              [componentTitle]="activeSection().title"
              [subtitle]="activeSection().description"
              [icon]="activeSection().icon"
              [bgIconAppearance]="activeSection().color"
              titleSize="6"
              [transparentBgC]="true"
            />
            <bmb-home-card
              bmbVerticalLayoutItem
              [rowGrow]="1"
              componentTitle="Resumen"
              [showRightButton]="false"
            >
              <div bmbVerticalLayout gapSize="s">
                @for (row of activeSection().rows; track row.label) {
                  <bmb-item-default
                    bmbVerticalLayoutItem
                    [label]="row.label"
                    [value]="row.value"
                  />
                }
              </div>
            </bmb-home-card>
          </div>
        </div>
      </main>
      <bmb-sidebar [elements]="navigation" />
    </div>
  `,
})
export class NavegacionStandAloneExample {
  readonly user = {
    name: 'Ana Martínez',
    image: 'https://picsum.photos/id/65/200/200',
    role: 'Alumna',
  };

  readonly sections: SiteSection[] = [
    {
      id: 1,
      title: 'Inicio',
      description: 'Resumen de tus servicios escolares.',
      icon: 'home',
      color: 'blue-primary',
      rows: [
        { label: 'Trámites activos', value: '2' },
        { label: 'Pagos pendientes', value: '1' },
      ],
    },
    {
      id: 2,
      title: 'Mi horario',
      description: 'Clases del periodo actual.',
      icon: 'calendar_today',
      color: 'blue-primary',
      rows: [
        { label: 'Química', value: 'Lun y Mié 10:00' },
        { label: 'Cálculo', value: 'Mar y Jue 12:00' },
      ],
    },
    {
      id: 3,
      title: 'Calificaciones',
      description: 'Resultados por materia.',
      icon: 'school',
      color: 'green-light',
      rows: [
        { label: 'Química', value: '95' },
        { label: 'Cálculo', value: '88' },
      ],
    },
    {
      id: 4,
      title: 'Pagos',
      description: 'Estado de cuenta y colegiaturas.',
      icon: 'payments',
      color: 'red-primary',
      rows: [
        { label: 'Colegiatura diciembre', value: '$12,500' },
        { label: 'Colegiatura noviembre', value: 'Pagado' },
      ],
    },
    {
      id: 5,
      title: 'Trámites',
      description: 'Solicitudes y su avance.',
      icon: 'description',
      color: 'blue-primary',
      rows: [
        { label: 'Constancia de estudios', value: 'En proceso' },
        { label: 'Reposición de credencial', value: 'Pendiente' },
      ],
    },
    {
      id: 6,
      title: 'Biblioteca',
      description: 'Préstamos y reservaciones.',
      icon: 'local_library',
      color: 'green-light',
      rows: [{ label: 'Préstamo activo', value: 'Vence mañana' }],
    },
  ];

  private readonly activeId = signal(1);

  readonly activeSection = computed(
    () =>
      this.sections.find((section) => section.id === this.activeId()) ??
      this.sections[0],
  );

  readonly navigation: SidebarElement[][] = [
    this.sections.map((section) => ({
      id: section.id,
      icon: section.icon,
      title: section.title,
      event: () => this.activeId.set(section.id),
    })),
  ];
}
