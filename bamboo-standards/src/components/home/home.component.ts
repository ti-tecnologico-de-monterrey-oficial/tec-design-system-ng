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
          @for (featuredItem of featuredItems; track featuredItem.title) {
            <bmb-card
              bmbLayoutItem
              [colSm]="4"
              [colLg]="3"
              margin="none"
              borderRadius="m"
            >
              <bmb-card-header>
                <bmb-badge
                  [text]="featuredItem.category"
                  [appearance]="featuredItem.appearance"
                />
                <bmb-title
                  [componentTitle]="featuredItem.title"
                  titleSize="4"
                />
              </bmb-card-header>
              <bmb-card-content>
                <div bmbVerticalLayout gapSize="s">
                  <bmb-simple-text
                    bmbVerticalLayoutItem
                    [text]="featuredItem.description"
                    [showFullText]="true"
                  />
                  <bmb-text-link
                    bmbVerticalLayoutItem
                    textLinkStyle="underlined"
                    [textLink]="featuredItem.linkLabel"
                    [link]="absoluteHref(featuredItem.href)"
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
              @for (resource of resources; track resource.title) {
                <div bmbLayoutItem [colSm]="4" [colLg]="6">
                  <div bmbVerticalLayout gapSize="xs">
                    <bmb-title
                      bmbVerticalLayoutItem
                      [componentTitle]="resource.title"
                      titleSize="5"
                    />
                    <bmb-simple-text
                      bmbVerticalLayoutItem
                      [text]="resource.description"
                      [showFullText]="true"
                    />
                    <bmb-text-link
                      bmbVerticalLayoutItem
                      [textLink]="resource.linkLabel"
                      [link]="resource.href"
                      [target]="resource.target"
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

  // bmb-text-link handles relative paths through routerLink, which is not available in Astro.
  // An absolute URL renders as a regular <a href>.
  absoluteHref(path: string): string {
    return new URL(path, window.location.origin).href;
  }

  get featuredItems() {
    const english = this.locale === 'en';
    const prefix = english ? '/en' : '';

    return [
      {
        category: english ? 'Guide' : 'Guía',
        appearance: 'info',
        title: english ? 'Design QA' : 'QA de diseño',
        description: english
          ? 'Compare Figma with local Storybook. Run an example, see screenshots, and download the sample report.'
          : 'Compara Figma con Storybook local. Ejecuta el ejemplo, mira las capturas y descarga el reporte de muestra.',
        linkLabel: english ? 'Try the QA example' : 'Ver ejemplo de QA',
        href: `${prefix}/guides/qa-design/`,
      },
      {
        category: english ? 'Guide' : 'Guía',
        appearance: 'info',
        title: english ? 'Branch and PR workflow' : 'Flujo de ramas y PR',
        description: english
          ? 'Move a ticket from its working branch to develop through feature-prod and QA.'
          : 'Cómo llevar un ticket desde la rama de trabajo hasta develop pasando por feature-prod y QA.',
        linkLabel: english ? 'View workflow' : 'Ver flujo',
        href: `${prefix}/guides/branches-and-pr-workflows/`,
      },
      {
        category: english ? 'Guide' : 'Guía',
        appearance: 'success',
        title: english ? 'Getting started' : 'Primeros pasos',
        description: english
          ? 'Learn how the technical guides are organized and how to navigate the documentation.'
          : 'Conoce la estructura de la documentación y cómo se organizan las guías técnicas.',
        linkLabel: english ? 'Get started' : 'Empezar',
        href: `${prefix}/guides/example/`,
      },
      {
        category: english ? 'Reference' : 'Referencia',
        appearance: 'warning',
        title: english ? 'Technical reference' : 'Referencia técnica',
        description: english
          ? 'Find conventions, naming guidance, and implementation details for components.'
          : 'Consulta convenciones, nomenclaturas y detalles de implementación de los componentes.',
        linkLabel: english ? 'View reference' : 'Ver referencia',
        href: `${prefix}/reference/example/`,
      },
    ];
  }

  get resources() {
    const english = this.locale === 'en';

    return [
      {
        title: english ? 'Repository' : 'Repositorio',
        description: english
          ? 'Source code for Bamboo’s Angular and React libraries.'
          : 'Código fuente de las librerías Angular y React de Bamboo.',
        linkLabel: english ? 'Open on GitHub' : 'Abrir en GitHub',
        href: 'https://github.com/ti-tecnologico-de-monterrey-oficial/tec-design-system-ng',
        target: '_blank' as const,
      },
      {
        title: english
          ? 'Starlight documentation'
          : 'Documentación de Starlight',
        description: english
          ? 'Reference for the framework used to build this site.'
          : 'Referencia del framework con el que se construye este sitio.',
        linkLabel: english ? 'Visit Starlight' : 'Ir a Starlight',
        href: 'https://starlight.astro.build',
        target: '_blank' as const,
      },
    ];
  }
}
