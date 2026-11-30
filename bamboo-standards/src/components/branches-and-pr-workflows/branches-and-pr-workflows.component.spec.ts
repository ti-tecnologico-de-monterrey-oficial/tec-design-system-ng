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

  describe('datos', () => {
    it('should define three consecutive steps', () => {
      expect(component.pasos.map((p) => p.numero)).toEqual([1, 2, 3]);
    });

    it('should have title, description and color in every step', () => {
      for (const paso of component.pasos) {
        expect(paso.titulo).toBeTruthy();
        expect(paso.descripcion).toBeTruthy();
        expect(['info', 'warning', 'success']).toContain(paso.color);
      }
    });

    it('should describe the flow: develop -> feature-prod -> develop', () => {
      const [uno, dos, tres] = component.pasos;
      expect(uno.titulo).toContain('develop');
      expect(dos.titulo).toContain('feature-prod');
      expect(tres.titulo).toContain('develop');
    });

    it('should define FAQ entries with title and text', () => {
      expect(component.preguntas.length).toBeGreaterThan(0);
      for (const faq of component.preguntas) {
        expect(faq.titulo).toBeTruthy();
        expect(faq.texto).toBeTruthy();
      }
    });
  });

  describe('renderizado', () => {
    it('should render English workflow content and documentation link', () => {
      fixture.componentRef.setInput('locale', 'en');
      fixture.detectChanges();

      const texto = host.textContent ?? '';
      expect(texto).toContain('Ticket workflow');
      expect(texto).toContain('Step 1');
      expect(texto).toContain('When can I delete the ticket branch?');
      expect(host.querySelector('bmb-text-link a')?.getAttribute('href')).toBe(
        'https://docs.github.com/en/pull-requests',
      );
    });

    it('should render the main title and subtitle', () => {
      const texto = host.textContent ?? '';
      expect(texto).toContain('Flujo de trabajo por ticket');
      expect(texto).toContain('Tres pasos para llevar un cambio');
    });

    it('should render the three branch tags', () => {
      const etiquetas = Array.from(host.querySelectorAll('bmb-tag')).map((t) =>
        t.textContent?.trim(),
      );
      expect(etiquetas).toHaveLength(3);
      for (const rama of ['develop', 'DS-XXXX', 'feature-prod']) {
        expect(etiquetas.some((e) => e?.includes(rama))).toBe(true);
      }
    });

    it('should render one card per step', () => {
      expect(host.querySelectorAll('bmb-card')).toHaveLength(
        component.pasos.length,
      );
    });

    it('should render badge, title and description of each step', () => {
      const texto = host.textContent ?? '';
      for (const paso of component.pasos) {
        expect(texto).toContain(`Paso ${paso.numero}`);
        expect(texto).toContain(paso.titulo);
        expect(texto).toContain(paso.descripcion);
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
        component.preguntas.length,
      );
    });

    it('should render the FAQ section title and every question', () => {
      const texto = host.textContent ?? '';
      expect(texto).toContain('Preguntas frecuentes');
      for (const faq of component.preguntas) {
        expect(texto).toContain(faq.titulo);
      }
    });

    it('should render two dividers separating the sections', () => {
      expect(host.querySelectorAll('bmb-divider')).toHaveLength(2);
    });

    it('should render the external pull requests link in a new tab', () => {
      const ancla = host.querySelector('bmb-text-link a') as HTMLAnchorElement;
      expect(ancla.getAttribute('href')).toBe(
        'https://docs.github.com/es/pull-requests',
      );
      expect(ancla.getAttribute('target')).toBe('_blank');
      expect(ancla.getAttribute('rel')).toContain('noopener');
    });
  });

  describe('layout', () => {
    it('should apply not-content to the root to avoid Starlight margins', () => {
      expect(host.querySelector('div.not-content')).not.toBeNull();
    });

    it('should use a vertical layout as the root container', () => {
      const raiz = host.querySelector('div.not-content') as HTMLElement;
      expect(raiz.classList).toContain('bmb_vertical-layout');
      expect(raiz.classList).toContain('bmb_gap-m');
    });

    it('should use the four layout directives', () => {
      for (const directiva of [
        BmbLayoutDirective,
        BmbLayoutItemDirective,
        BmbVerticalLayoutDirective,
        BmbVerticalLayoutItemDirective,
      ]) {
        expect(
          fixture.debugElement.queryAll(By.directive(directiva)).length,
        ).toBeGreaterThan(0);
      }
    });

    it('should mark every section of the root layout as a vertical item', () => {
      const raiz = host.querySelector('div.not-content') as HTMLElement;
      for (const hijo of Array.from(raiz.children)) {
        expect(hijo.classList).toContain('bmb_vertical-layout-item');
      }
    });

    it('should center the branch tags in a horizontal layout', () => {
      const etiqueta = host.querySelector('bmb-tag') as HTMLElement;
      const fila = etiqueta.parentElement as HTMLElement;
      expect(fila.classList).toContain('bmb_layout');
      expect(fila.classList).toContain('bmb_justify-center');
      expect(etiqueta.classList).toContain('bmb_layout-item');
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
