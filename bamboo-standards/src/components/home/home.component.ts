import { ChangeDetectionStrategy, Component } from '@angular/core';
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
          componentTitle="Documentación técnica de Bamboo"
          subtitle="Guías, estándares y flujos de trabajo para construir con el Design System del Tec de Monterrey"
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
                <bmb-badge [text]="tarjeta.etiqueta" [appearance]="tarjeta.color" />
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
          <bmb-title bmbVerticalLayoutItem componentTitle="Recursos" titleSize="3" />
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
  // bmb-text-link trata las rutas relativas con routerLink, que no existe en Astro.
  // Una URL absoluta genera un <a href> normal.
  enlaceAbsoluto(ruta: string): string {
    return new URL(ruta, window.location.origin).href;
  }

  readonly destacadas = [
    {
      etiqueta: 'Guía',
      color: 'info',
      titulo: 'Flujo de ramas y PR',
      descripcion:
        'Cómo llevar un ticket desde la rama de trabajo hasta develop pasando por feature-prod y QA.',
      enlaceTexto: 'Ver flujo',
      enlace: '/guides/branches-and-pr-workflows/',
    },
    {
      etiqueta: 'Guía',
      color: 'success',
      titulo: 'Primeros pasos',
      descripcion:
        'Conoce la estructura de la documentación y cómo se organizan las guías técnicas.',
      enlaceTexto: 'Empezar',
      enlace: '/guides/example/',
    },
    {
      etiqueta: 'Referencia',
      color: 'warning',
      titulo: 'Referencia técnica',
      descripcion:
        'Consulta convenciones, nomenclaturas y detalles de implementación de los componentes.',
      enlaceTexto: 'Ver referencia',
      enlace: '/reference/example/',
    },
  ];

  readonly recursos = [
    {
      titulo: 'Repositorio',
      descripcion: 'Código fuente de las librerías Angular y React de Bamboo.',
      enlaceTexto: 'Abrir en GitHub',
      enlace: 'https://github.com/ti-tecnologico-de-monterrey-oficial/tec-design-system-ng',
      target: '_blank' as const,
    },
    {
      titulo: 'Documentación de Starlight',
      descripcion: 'Referencia del framework con el que se construye este sitio.',
      enlaceTexto: 'Ir a Starlight',
      enlace: 'https://starlight.astro.build',
      target: '_blank' as const,
    },
  ];
}
