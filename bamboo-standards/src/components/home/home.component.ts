import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BmbBadgeComponent } from '../../../../ui-angular/src/lib/components/bmb-badge/bmb-badge.component';
import {
  BmbCardComponent,
  BmbCardContentComponent,
  BmbCardHeaderComponent,
} from '../../../../ui-angular/src/lib/components/bmb-card/bmb-card.component';
import { BmbDividerComponent } from '../../../../ui-angular/src/lib/components/bmb-divider/bmb-divider.component';
import { BmbSimpleTextComponent } from '../../../../ui-angular/src/lib/components/bmb-simple-text/bmb-simple-text.component';
import { BmbTextLinkComponent } from '../../../../ui-angular/src/lib/components/bmb-text-link/bmb-text-link.component';
import { BmbTitleComponent } from '../../../../ui-angular/src/lib/components/bmb-title/bmb-title.component';
import { BmbLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout.directive';
import { BmbLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout-item.directive';
import { BmbVerticalLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout.directive';
import { BmbVerticalLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout-item.directive';

@Component({
  selector: 'bamboo-home',
  standalone: true,
  imports: [
    BmbBadgeComponent,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbCardHeaderComponent,
    BmbDividerComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleTextComponent,
    BmbTextLinkComponent,
    BmbTitleComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="not-content" bmbVerticalLayout gapSize="l">
      <div bmbVerticalLayoutItem>
        <bmb-title
          [componentTitle]="copy.title"
          [subtitle]="copy.subtitle"
          titleSize="1"
        />
      </div>

      <div bmbVerticalLayoutItem>
        <div bmbLayout gapSize="m" margin="none">
          @for (tarjeta of destacadas; track tarjeta.titulo) {
            <bmb-card
              bmbLayoutItem
              [colSm]="4"
              [colLg]="4"
              type="outline"
              margin="none"
              borderRadius="m"
            >
              <bmb-card-header>
                <bmb-badge
                  [text]="tarjeta.etiqueta"
                  [appearance]="tarjeta.color"
                />
                <bmb-title [componentTitle]="tarjeta.titulo" titleSize="4" />
              </bmb-card-header>
              <bmb-card-content>
                <div bmbVerticalLayout gapSize="s">
                  <bmb-simple-text
                    bmbVerticalLayoutItem
                    [text]="tarjeta.descripcion"
                    [showFullText]="true"
                  />
                  <bmb-text-link
                    bmbVerticalLayoutItem
                    [textLink]="tarjeta.enlaceTexto"
                    [link]="enlaceAbsoluto(tarjeta.enlace)"
                    target="_self"
                  />
                </div>
              </bmb-card-content>
            </bmb-card>
          }
        </div>
      </div>

      <bmb-divider bmbVerticalLayoutItem />

      <div bmbVerticalLayoutItem>
        <div bmbVerticalLayout gapSize="s">
          <bmb-title
            bmbVerticalLayoutItem
            [componentTitle]="copy.resourcesTitle"
            titleSize="3"
          />
          <div bmbVerticalLayoutItem>
            <div bmbLayout gapSize="m" margin="none">
              @for (recurso of recursos; track recurso.titulo) {
                <div bmbLayoutItem [colSm]="4" [colLg]="6">
                  <div bmbVerticalLayout gapSize="xs">
                    <bmb-title
                      bmbVerticalLayoutItem
                      [componentTitle]="recurso.titulo"
                      titleSize="5"
                    />
                    <bmb-simple-text
                      bmbVerticalLayoutItem
                      [text]="recurso.descripcion"
                      [showFullText]="true"
                    />
                    <bmb-text-link
                      bmbVerticalLayoutItem
                      [textLink]="recurso.enlaceTexto"
                      [link]="recurso.enlace"
                      [target]="recurso.target"
                    />
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class HomeComponent {
  @Input() locale: 'es' | 'en' = 'es';

  get copy() {
    return this.locale === 'en'
      ? {
          title: 'Bamboo Technical Documentation',
          subtitle:
            'Guides, standards, and workflows for building with Tecnológico de Monterrey’s Design System',
          resourcesTitle: 'Resources',
        }
      : {
          title: 'Documentación técnica de Bamboo',
          subtitle:
            'Guías, estándares y flujos de trabajo para construir con el Design System del Tec de Monterrey',
          resourcesTitle: 'Recursos',
        };
  }

  // bmb-text-link trata las rutas relativas con routerLink, que no existe en Astro.
  // Una URL absoluta genera un <a href> normal.
  enlaceAbsoluto(ruta: string): string {
    return new URL(ruta, window.location.origin).href;
  }

  get destacadas() {
    const english = this.locale === 'en';
    const prefix = english ? '/en' : '';

    return [
      {
        etiqueta: english ? 'Guide' : 'Guía',
        color: 'info',
        titulo: english ? 'Branch and PR workflow' : 'Flujo de ramas y PR',
        descripcion: english
          ? 'Move a ticket from its working branch to develop through feature-prod and QA.'
          : 'Cómo llevar un ticket desde la rama de trabajo hasta develop pasando por feature-prod y QA.',
        enlaceTexto: english ? 'View workflow' : 'Ver flujo',
        enlace: `${prefix}/guides/branches-and-pr-workflows/`,
      },
      {
        etiqueta: english ? 'Guide' : 'Guía',
        color: 'success',
        titulo: english ? 'Getting started' : 'Primeros pasos',
        descripcion: english
          ? 'Learn how the technical guides are organized and how to navigate the documentation.'
          : 'Conoce la estructura de la documentación y cómo se organizan las guías técnicas.',
        enlaceTexto: english ? 'Get started' : 'Empezar',
        enlace: `${prefix}/guides/example/`,
      },
      {
        etiqueta: english ? 'Reference' : 'Referencia',
        color: 'warning',
        titulo: english ? 'Technical reference' : 'Referencia técnica',
        descripcion: english
          ? 'Find conventions, naming guidance, and implementation details for components.'
          : 'Consulta convenciones, nomenclaturas y detalles de implementación de los componentes.',
        enlaceTexto: english ? 'View reference' : 'Ver referencia',
        enlace: `${prefix}/reference/example/`,
      },
    ];
  }

  get recursos() {
    const english = this.locale === 'en';

    return [
      {
        titulo: english ? 'Repository' : 'Repositorio',
        descripcion: english
          ? 'Source code for Bamboo’s Angular and React libraries.'
          : 'Código fuente de las librerías Angular y React de Bamboo.',
        enlaceTexto: english ? 'Open on GitHub' : 'Abrir en GitHub',
        enlace:
          'https://github.com/ti-tecnologico-de-monterrey-oficial/tec-design-system-ng',
        target: '_blank' as const,
      },
      {
        titulo: english
          ? 'Starlight documentation'
          : 'Documentación de Starlight',
        descripcion: english
          ? 'Reference for the framework used to build this site.'
          : 'Referencia del framework con el que se construye este sitio.',
        enlaceTexto: english ? 'Visit Starlight' : 'Ir a Starlight',
        enlace: 'https://starlight.astro.build',
        target: '_blank' as const,
      },
    ];
  }
}
