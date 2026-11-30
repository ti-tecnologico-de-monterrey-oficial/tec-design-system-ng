import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BmbBadgeComponent } from '../../../../ui-angular/src/lib/components/bmb-badge/bmb-badge.component';
import { BmbImageComponent } from '../../../../ui-angular/src/lib/components/bmb-image/bmb-image.component';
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
import { BmbTitleComponent } from '../../../../ui-angular/src/lib/components/bmb-title/bmb-title.component';

@Component({
  selector: 'bamboo-branches-and-pr-workflows',
  standalone: true,
  imports: [
    BmbBadgeComponent,
    BmbCardComponent,
    BmbCardHeaderComponent,
    BmbCardContentComponent,
    BmbCardFooterComponent,
    BmbDividerComponent,
    BmbImageComponent,
    BmbSimpleTextComponent,
    BmbTagComponent,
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

      <div bmbVerticalLayoutItem>
        <bmb-simple-text
          bmbVerticalLayoutItem
          [text]="copy.workflowDescription"
          [showFullText]="true"
        />
        <bmb-image
          bmbVerticalLayoutItem
          [src]="workflowDiagramSrc"
          [alt]="copy.workflowDiagramAlt"
          ratio="5 / 3"
          objectFit="contain"
        />
      </div>

      <bmb-divider bmbVerticalLayoutItem />

      <div bmbVerticalLayoutItem>
        <div bmbVerticalLayout gapSize="m" margin="none">
          @for (step of steps; track step.number) {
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
                    [text]="copy.stepLabel + step.number"
                    [appearance]="step.appearance"
                    bmbLayoutItem
                  />
                  <bmb-title
                    [componentTitle]="step.title"
                    titleSize="4"
                    bmbLayoutItem
                  />
                </section>
              </bmb-card-header>
              <bmb-card-content>
                <bmb-simple-text
                  [text]="step.description"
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
          @for (question of questions; track question.title) {
            <details
              bmbVerticalLayoutItem
              class="bmb_accordion-simple-text"
            >
              <summary
                class="bmb_accordion-simple-text-wrapper-content"
              >
                {{ question.title }}
              </summary>
              <div class="bmb_accordion-simple-text-wrapper">
                <bmb-simple-text
                  [text]="question.text"
                  [showFullText]="true"
                />
              </div>
            </details>
          }
        </div>
      </div>

      <span class="bmb_text-link" bmbVerticalLayoutItem>
        <a
          class="bmb_text-link-item"
          [href]="copy.pullRequestsUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="bmb_check-external-link-button-element bmb_text-link-text">
            {{ copy.moreInfo }}
          </span>
        </a>
      </span>
    </div>
  `,
})
export class BranchesAndPrWorkflowsComponent {
  @Input() locale: 'es' | 'en' = 'es';
  @Input() workflowDiagramSrc = '';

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
          workflowDescription:
            'Each ticket follows this workflow: branch from develop, merge into feature-prod for testing and QA, then merge into develop for deployment.',
          workflowDiagramAlt:
            'Workflow diagram: branch DS-XXXX starts from develop, a first pull request merges it into feature-prod for testing and QA, and a second pull request merges it into develop for deployment.',
        }
      : {
          title: 'Flujo de trabajo por ticket',
          subtitle:
            'Tres pasos para llevar un cambio de la rama del ticket al despliegue',
          stepLabel: 'Paso ',
          faqTitle: 'Preguntas frecuentes',
          moreInfo: 'Más información sobre Pull Requests',
          pullRequestsUrl: 'https://docs.github.com/es/pull-requests',
          workflowDescription:
            'Cada ticket sigue este flujo: la rama sale de develop, pasa primero por feature-prod (pruebas y QA) y regresa a develop para el despliegue.',
          workflowDiagramAlt:
            'Diagrama del flujo: la rama DS-XXXX sale de develop, un primer PR la integra a feature-prod para pruebas y QA, y un segundo PR la integra a develop para el despliegue.',
        };
  }

  get steps() {
    return this.locale === 'en'
      ? [
          {
            number: 1,
            appearance: 'info',
            title: 'Create the ticket branch from develop',
            description:
              'Use the Jira key in the branch name (for example, DS-XXXX) and make your commits there.',
          },
          {
            number: 2,
            appearance: 'warning',
            title: 'Open the first PR from your branch to feature-prod',
            description:
              'A teammate reviews the code. After it is merged, tests run in feature-prod and QA approves the change.',
          },
          {
            number: 3,
            appearance: 'success',
            title: 'Open a second PR from the same branch to develop',
            description:
              'This PR also goes through review. Once merged, the change is in the branch used for deployment. Keep the ticket branch until this step is complete.',
          },
        ]
      : [
          {
            number: 1,
            appearance: 'info',
            title: 'Crea la rama del ticket desde develop',
            description:
              'Usa el identificador de Jira en el nombre de la rama (por ejemplo DS-XXXX) y haz ahí tus commits.',
          },
          {
            number: 2,
            appearance: 'warning',
            title: 'Abre el primer PR de tu rama a feature-prod',
            description:
              'Un colega revisa el código. Al integrarlo, se hacen las pruebas en feature-prod y QA da el visto bueno.',
          },
          {
            number: 3,
            appearance: 'success',
            title: 'Abre el segundo PR de la misma rama a develop',
            description:
              'Este PR también pasa por revisión. Una vez integrado, el cambio queda en la rama desde la que se hace el despliegue. Guarda la rama del ticket hasta completar este paso.',
          },
        ];
  }

  get questions() {
    return this.locale === 'en'
      ? [
          {
            title: 'When can I delete the ticket branch?',
            text: 'Only after the second PR to develop has been merged. Keep the branch until then.',
          },
          {
            title: 'What if QA finds an issue?',
            text: 'Fix it on the same ticket branch, add your commits, and update the PR to feature-prod to repeat the review and tests.',
          },
        ]
      : [
          {
            title: '¿Cuándo puedo borrar la rama del ticket?',
            text: 'Solo después de que el segundo PR a develop esté integrado. Hasta entonces la rama debe conservarse.',
          },
          {
            title: '¿Qué pasa si QA encuentra un error?',
            text: 'Corrige en la misma rama del ticket, agrega los commits y actualiza el PR a feature-prod para repetir revisión y pruebas.',
          },
        ];
  }
}
