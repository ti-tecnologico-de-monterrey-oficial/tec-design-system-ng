import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BmbLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout.directive';
import { BmbLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout-item.directive';
import { BmbVerticalLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout.directive';
import { BmbVerticalLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout-item.directive';
import { BranchesAndPrWorkflowsComponent } from './branches-and-pr-workflows.component';

describe('BranchesAndPrWorkflowsComponent', () => {
  let fixture: ComponentFixture<BranchesAndPrWorkflowsComponent>;
  let component: BranchesAndPrWorkflowsComponent;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BranchesAndPrWorkflowsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BranchesAndPrWorkflowsComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('data', () => {
    it('should define three consecutive steps', () => {
      expect(component.steps.map((step) => step.number)).toEqual([1, 2, 3]);
    });

    it('should have title, description and color in every step', () => {
      for (const step of component.steps) {
        expect(step.title).toBeTruthy();
        expect(step.description).toBeTruthy();
        expect(['info', 'warning', 'success']).toContain(step.appearance);
      }
    });

    it('should describe the flow: develop -> feature-prod -> develop', () => {
      const [firstStep, secondStep, thirdStep] = component.steps;
      expect(firstStep.title).toContain('develop');
      expect(secondStep.title).toContain('feature-prod');
      expect(thirdStep.title).toContain('develop');
    });

    it('should define FAQ entries with title and text', () => {
      expect(component.questions.length).toBeGreaterThan(0);
      for (const question of component.questions) {
        expect(question.title).toBeTruthy();
        expect(question.text).toBeTruthy();
      }
    });
  });

  describe('rendering', () => {
    it('should render English workflow content and documentation link', () => {
      fixture.componentRef.setInput('locale', 'en');
      fixture.componentRef.setInput('workflowDiagramSrc', '/assets/workflow.svg');
      fixture.detectChanges();

      const textContent = host.textContent ?? '';
      expect(textContent).toContain('Ticket workflow');
      expect(textContent).toContain(
        'Each ticket follows this workflow: branch from develop',
      );
      expect(textContent).toContain('Step 1');
      expect(textContent).toContain('When can I delete the ticket branch?');
      expect(host.querySelector('bmb-image img')?.getAttribute('src')).toBe(
        '/assets/workflow.svg',
      );
      expect(host.querySelector('bmb-image img')?.getAttribute('alt')).toBe(
        'Workflow diagram: branch DS-XXXX starts from develop, a first pull request merges it into feature-prod for testing and QA, and a second pull request merges it into develop for deployment.',
      );
      expect(host.querySelector('bmb-text-link a')?.getAttribute('href')).toBe(
        'https://docs.github.com/en/pull-requests',
      );
      expect(host.querySelector('bmb-text-link bmb-icon')).toBeNull();
    });

    it('should render the main title and subtitle', () => {
      const textContent = host.textContent ?? '';
      expect(textContent).toContain('Flujo de trabajo por ticket');
      expect(textContent).toContain('Tres pasos para llevar un cambio');
    });

    it('should render the three branch tags', () => {
      const tags = Array.from(host.querySelectorAll('bmb-tag')).map((tag) =>
        tag.textContent?.trim(),
      );
      expect(tags).toHaveLength(3);
      for (const branchName of ['develop', 'DS-XXXX', 'feature-prod']) {
        expect(tags.some((tagText) => tagText?.includes(branchName))).toBe(
          true,
        );
      }
    });

    it('should render one card per step', () => {
      expect(host.querySelectorAll('bmb-card')).toHaveLength(
        component.steps.length,
      );
    });

    it('should render badge, title and description of each step', () => {
      const textContent = host.textContent ?? '';
      for (const step of component.steps) {
        expect(textContent).toContain(`Paso ${step.number}`);
        expect(textContent).toContain(step.title);
        expect(textContent).toContain(step.description);
      }
    });

    it('should render the steps in order', () => {
      const badges = Array.from(host.querySelectorAll('bmb-badge')).map((b) =>
        b.textContent?.trim(),
      );
      expect(badges).toEqual(['Paso 1', 'Paso 2', 'Paso 3']);
    });

    it('should render one accordion per question', () => {
      expect(host.querySelectorAll('bmb-accordion-simple-text')).toHaveLength(
        component.questions.length,
      );
    });

    it('should render the FAQ section title and every question', () => {
      const textContent = host.textContent ?? '';
      expect(textContent).toContain('Preguntas frecuentes');
      for (const question of component.questions) {
        expect(textContent).toContain(question.title);
      }
    });

    it('should render two dividers separating the sections', () => {
      expect(host.querySelectorAll('bmb-divider')).toHaveLength(2);
    });

    it('should render the external pull requests link in a new tab', () => {
      const anchor = host.querySelector('bmb-text-link a') as HTMLAnchorElement;
      expect(anchor.getAttribute('href')).toBe(
        'https://docs.github.com/es/pull-requests',
      );
      expect(anchor.getAttribute('target')).toBe('_blank');
      expect(anchor.getAttribute('rel')).toContain('noopener');
    });
  });

  describe('layout', () => {
    it('should apply not-content to the root to avoid Starlight margins', () => {
      expect(host.querySelector('div.not-content')).not.toBeNull();
    });

    it('should use a vertical layout as the root container', () => {
      const root = host.querySelector('div.not-content') as HTMLElement;
      expect(root.classList).toContain('bmb_vertical-layout');
      expect(root.classList).toContain('bmb_gap-m');
    });

    it('should use the four layout directives', () => {
      for (const directive of [
        BmbLayoutDirective,
        BmbLayoutItemDirective,
        BmbVerticalLayoutDirective,
        BmbVerticalLayoutItemDirective,
      ]) {
        expect(
          fixture.debugElement.queryAll(By.directive(directive)).length,
        ).toBeGreaterThan(0);
      }
    });

    it('should mark every section of the root layout as a vertical item', () => {
      const root = host.querySelector('div.not-content') as HTMLElement;
      for (const child of Array.from(root.children)) {
        expect(child.classList).toContain('bmb_vertical-layout-item');
      }
    });

    it('should center the branch tags in a horizontal layout', () => {
      const tag = host.querySelector('bmb-tag') as HTMLElement;
      const row = tag.parentElement as HTMLElement;
      expect(row.classList).toContain('bmb_layout');
      expect(row.classList).toContain('bmb_justify-center');
      expect(tag.classList).toContain('bmb_layout-item');
    });

    it('should stack the step cards as vertical layout items', () => {
      for (const card of Array.from(host.querySelectorAll('bmb-card'))) {
        expect(card.classList).toContain('bmb_vertical-layout-item');
        expect(card.parentElement?.classList).toContain('bmb_vertical-layout');
      }
    });

    it('should lay out badge and title of each step as layout items', () => {
      const badge = host.querySelector('bmb-card bmb-badge') as HTMLElement;
      expect(badge.classList).toContain('bmb_layout-item');
      expect(badge.parentElement?.classList).toContain('bmb_layout');
    });
  });
});
