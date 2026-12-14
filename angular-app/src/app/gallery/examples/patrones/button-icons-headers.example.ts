import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  BmbDividerComponent,
  BmbHomeCardComponent,
  BmbItemDefaultComponent,
  BmbLayoutDirective,
  BmbNavigationBarComponent,
  BmbSimpleTextComponent,
  BmbTitleContentComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbActionHeader,
} from 'ui-angular';

@Component({
  selector: 'app-button-icons-headers-example',
  imports: [
    BmbDividerComponent,
    BmbHomeCardComponent,
    BmbItemDefaultComponent,
    BmbLayoutDirective,
    BmbNavigationBarComponent,
    BmbSimpleTextComponent,
    BmbTitleContentComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bmb-home-card
      componentTitle="Control escolar"
      subtitle="Mis servicios"
      icon="school"
      bgIconAppearance="blue-primary"
      [actionHeaders]="globalActions"
      [showRightButton]="false"
    >
      <div bmbVerticalLayout gapSize="m">
        <div bmbVerticalLayoutItem>
          <div
            bmbLayout
            margin="none"
            justify="spaceBetween"
            alignItems="center"
            [avoidRowWrap]="true"
          >
            <bmb-title-content
              componentTitle="Calificaciones"
              subtitle="Periodo actual"
              titleSize="4"
              [transparentBgC]="true"
            />
            <bmb-navigation-bar
              [actionHeaders]="contentActions"
              [iconSize]="20"
              gapSize="s"
            />
          </div>
        </div>
        <bmb-divider bmbVerticalLayoutItem [removeMargin]="true" />
        @for (grade of grades; track grade.label) {
          <bmb-item-default
            bmbVerticalLayoutItem
            [label]="grade.label"
            [value]="grade.value"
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
export class ButtonIconsHeadersExample {
  readonly lastAction = signal<string | null>(null);

  readonly globalActions: IBmbActionHeader[] = [
    {
      icon: 'help',
      tooltipText: 'Ayuda',
      action: () => this.lastAction.set('Ayuda (global)'),
    },
  ];

  readonly contentActions: IBmbActionHeader[] = [
    {
      icon: 'refresh',
      alt: 'Actualizar',
      tooltipText: 'Actualizar',
      action: () => this.lastAction.set('Actualizar calificaciones'),
    },
    {
      icon: 'filter_list',
      alt: 'Filtrar',
      tooltipText: 'Filtrar',
      action: () => this.lastAction.set('Filtrar calificaciones'),
    },
    {
      icon: 'download',
      alt: 'Exportar',
      tooltipText: 'Exportar',
      action: () => this.lastAction.set('Exportar calificaciones'),
    },
  ];

  readonly grades = [
    { label: 'Química', value: '95' },
    { label: 'Cálculo', value: '88' },
    { label: 'Ética', value: '97' },
  ];
}
