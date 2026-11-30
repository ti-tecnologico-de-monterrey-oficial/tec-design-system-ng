import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BmbAccordionSimpleTextComponent } from '../../../../ui-angular/src/lib/components/bmb-accordion/bmb-accordion-simple-text/bmb-accordion-simple-text.component';
import { BmbBadgeComponent } from '../../../../ui-angular/src/lib/components/bmb-badge/bmb-badge.component';
import {
  BmbCardComponent,
  BmbCardContentComponent,
  BmbCardFooterComponent,
  BmbCardHeaderComponent,
} from '../../../../ui-angular/src/lib/components/bmb-card/bmb-card.component';
import { BmbLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout.directive';
import { BmbLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout-item.directive';
import { BmbVerticalLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout.directive';
import { BmbVerticalLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout-item.directive';
import { BmbDividerComponent } from '../../../../ui-angular/src/lib/components/bmb-divider/bmb-divider.component';
import { BmbSimpleTextComponent } from '../../../../ui-angular/src/lib/components/bmb-simple-text/bmb-simple-text.component';
import { BmbTagComponent } from '../../../../ui-angular/src/lib/components/bmb-tags/bmb-tags.component';
import { BmbTextLinkComponent } from '../../../../ui-angular/src/lib/components/bmb-text-link/bmb-text-link.component';
import { BmbTitleComponent } from '../../../../ui-angular/src/lib/components/bmb-title/bmb-title.component';

@Component({
  selector: 'bamboo-branches-and-pr-workflows',
  standalone: true,
  imports: [
    BmbAccordionSimpleTextComponent,
    BmbBadgeComponent,
    BmbCardComponent,
    BmbCardHeaderComponent,
    BmbCardContentComponent,
    BmbCardFooterComponent,
    BmbDividerComponent,
    BmbSimpleTextComponent,
    BmbTagComponent,
    BmbTextLinkComponent,
    BmbTitleComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="not-content" bmbVerticalLayout gapSize="m">
      <div bmbVerticalLayoutItem>
        <bmb-title [componentTitle]="copy.title" [subtitle]="copy.subtitle" />
      </div>

      <div bmbVerticalLayoutItem>
        <div
          bmbLayout
          gapSize="s"
          margin="s"
          alignItems="center"
          justify="center"
        >
          <bmb-tag bmbLayoutItem text="develop" appearance="success" />
          <bmb-tag bmbLayoutItem text="DS-XXXX" appearance="info" />
          <bmb-tag bmbLayoutItem text="feature-prod" appearance="warning" />
        </div>
      </div>

      <bmb-divider bmbVerticalLayoutItem />

      <div bmbVerticalLayoutItem>
        <div bmbVerticalLayout gapSize="m" margin="none">
          @for (paso of pasos; track paso.numero) {
            <bmb-card bmbVerticalLayoutItem margin="none" [rowGrow]="1">
              <bmb-card-header>
                <section
                  bmbLayout
                  margin="none"
                  gapSize="m"
                  alignItems="center"
                  [dynamicCols]="true"
                >
                  <bmb-badge
                    [text]="copy.stepLabel + paso.numero"
                    [appearance]="paso.color"
                    bmbLayoutItem
                  />
                  <bmb-title
                    [componentTitle]="paso.titulo"
                    titleSize="4"
                    bmbLayoutItem
                  />
                </section>
              </bmb-card-header>
              <bmb-card-content>
                <bmb-simple-text
                  [text]="paso.descripcion"
                  [showFullText]="true"
                />
              </bmb-card-content>
              <bmb-card-footer padding="xl" />
            </bmb-card>
          }
        </div>
      </div>

      <bmb-divider bmbVerticalLayoutItem />

      <div bmbVerticalLayoutItem>
        <div bmbVerticalLayout gapSize="s">
          <bmb-title
            bmbVerticalLayoutItem
            [componentTitle]="copy.faqTitle"
            titleSize="4"
          />
          @for (faq of preguntas; track faq.titulo) {
            <bmb-accordion-simple-text
              bmbVerticalLayoutItem
              [titleContent]="faq.titulo"
              [textContent]="faq.texto"
            />
          }
        </div>
      </div>

      <bmb-text-link
        bmbVerticalLayoutItem
        [textLink]="copy.moreInfo"
        [link]="copy.pullRequestsUrl"
        target="_blank"
      />
    </div>
  `,
})
export class BranchesAndPrWorkflowsComponent {
  @Input() locale: 'es' | 'en' = 'es';

  get copy() {
    return this.locale === 'en'
      ? {
          title: 'Ticket workflow',
          subtitle:
            'Three steps to take a change from the ticket branch to deployment',
          stepLabel: 'Step ',
          faqTitle: 'Frequently asked questions',
          moreInfo: 'More about pull requests',
          pullRequestsUrl: 'https://docs.github.com/en/pull-requests',
        }
      : {
          title: 'Flujo de trabajo por ticket',
          subtitle:
            'Tres pasos para llevar un cambio de la rama del ticket al despliegue',
          stepLabel: 'Paso ',
          faqTitle: 'Preguntas frecuentes',
          moreInfo: 'Más información sobre Pull Requests',
          pullRequestsUrl: 'https://docs.github.com/es/pull-requests',
        };
  }

  get pasos() {
    return this.locale === 'en'
      ? [
          {
            numero: 1,
            color: 'info',
            titulo: 'Create the ticket branch from develop',
            descripcion:
              'Use the Jira key in the branch name (for example, DS-XXXX) and make your commits there.',
          },
          {
            numero: 2,
            color: 'warning',
            titulo: 'Open the first PR from your branch to feature-prod',
            descripcion:
              'A teammate reviews the code. After it is merged, tests run in feature-prod and QA approves the change.',
          },
          {
            numero: 3,
            color: 'success',
            titulo: 'Open a second PR from the same branch to develop',
            descripcion:
              'This PR also goes through review. Once merged, the change is in the branch used for deployment. Keep the ticket branch until this step is complete.',
          },
        ]
      : [
          {
            numero: 1,
            color: 'info',
            titulo: 'Crea la rama del ticket desde develop',
            descripcion:
              'Usa el identificador de Jira en el nombre de la rama (por ejemplo DS-XXXX) y haz ahí tus commits.',
          },
          {
            numero: 2,
            color: 'warning',
            titulo: 'Abre el primer PR de tu rama a feature-prod',
            descripcion:
              'Un colega revisa el código. Al integrarlo, se hacen las pruebas en feature-prod y QA da el visto bueno.',
          },
          {
            numero: 3,
            color: 'success',
            titulo: 'Abre el segundo PR de la misma rama a develop',
            descripcion:
              'Este PR también pasa por revisión. Una vez integrado, el cambio queda en la rama desde la que se hace el despliegue. Guarda la rama del ticket hasta completar este paso.',
          },
        ];
  }

  get preguntas() {
    return this.locale === 'en'
      ? [
          {
            titulo: 'When can I delete the ticket branch?',
            texto:
              'Only after the second PR to develop has been merged. Keep the branch until then.',
          },
          {
            titulo: 'What if QA finds an issue?',
            texto:
              'Fix it on the same ticket branch, add your commits, and update the PR to feature-prod to repeat the review and tests.',
          },
        ]
      : [
          {
            titulo: '¿Cuándo puedo borrar la rama del ticket?',
            texto:
              'Solo después de que el segundo PR a develop esté integrado. Hasta entonces la rama debe conservarse.',
          },
          {
            titulo: '¿Qué pasa si QA encuentra un error?',
            texto:
              'Corrige en la misma rama del ticket, agrega los commits y actualiza el PR a feature-prod para repetir revisión y pruebas.',
          },
        ];
  }
}
