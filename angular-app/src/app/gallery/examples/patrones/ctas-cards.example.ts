import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  BmbContainerButtonComponent,
  BmbHomeCardComponent,
  BmbSimpleTextComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';

interface CtaPath {
  id: string;
  title: string;
  body: string;
  icon: string;
}

@Component({
  selector: 'app-ctas-cards-example',
  imports: [
    BmbContainerButtonComponent,
    BmbHomeCardComponent,
    BmbSimpleTextComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bmb-home-card
      componentTitle="¿Cómo quieres continuar?"
      subtitle="Elige la opción que mejor te describe"
      icon="alt_route"
      bgIconAppearance="green-light"
      [showRightButton]="false"
    >
      <div bmbVerticalLayout gapSize="m">
        @for (path of paths; track path.id) {
          <bmb-container-button
            bmbVerticalLayoutItem
            [componentTitle]="path.title"
            [subtitle]="path.body"
            [iconLeft]="path.icon"
            iconRight="chevron_right"
            (onButton)="selectedPath.set(path.title)"
          />
        }
        @if (selectedPath(); as title) {
          <bmb-simple-text
            bmbVerticalLayoutItem
            [text]="'Elegiste: ' + title"
            color="general-contrasts-60"
          />
        }
      </div>
    </bmb-home-card>
  `,
})
export class CtasCardsExample {
  readonly paths: CtaPath[] = [
    {
      id: 'nuevo',
      title: 'Soy cliente nuevo',
      body: 'Crea tu cuenta y conoce los planes disponibles.',
      icon: 'person_add',
    },
    {
      id: 'cuenta',
      title: 'Ya tengo cuenta',
      body: 'Inicia sesión para continuar con tu proceso.',
      icon: 'login',
    },
    {
      id: 'distribuidor',
      title: 'Quiero ser distribuidor',
      body: 'Conoce los requisitos para vender nuestros productos.',
      icon: 'storefront',
    },
  ];

  readonly selectedPath = signal<string | null>(null);
}
