import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BmbLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout.directive';
import { BmbLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout-item.directive';
import { BmbVerticalLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout.directive';
import { BmbVerticalLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout-item.directive';
import * as docsUtils from '../../../../docs/utils/utils';
import { DocsUtilsComponent } from './docs-utils.component';

describe('DocsUtilsComponent', () => {
  let fixture: ComponentFixture<DocsUtilsComponent>;
  let component: DocsUtilsComponent;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocsUtilsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DocsUtilsComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('datos', () => {
    it('should render all 16 requested topics in order with anchor links', () => {
      const expectedIds = [
        'imports',
        'types-and-interfaces',
        'general-constants',
        'page-structure',
        'attribute-formatting-utilities',
        'name-and-link-utilities',
        'events',
        'alerts-and-callout-blocks',
        'dom-architecture-sections',
        'code-examples-typescript--html--reactive-forms',
        'general-component-descriptions',
        'typography-and-design-tokens-foundations',
        'angular-providers',
        'description-generators-for-component-variants',
        'color-list',
        'documentation-checklist-internal-comment',
      ];

      expect(component.gruposOrdenados.map((group) => group.id)).toEqual(
        expectedIds,
      );
      expect(
        Array.from(host.querySelectorAll('ol a')).map((link) =>
          link.getAttribute('href'),
        ),
      ).toEqual(expectedIds.map((id) => `#${id}`));
      expect(host.textContent).toContain('1. Imports');
      expect(host.textContent).toContain('16. Checklist de documentación');
    });

    it('should define unique group ids', () => {
      const ids = component.grupos.map((g) => g.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('should have complete data in every group and helper', () => {
      for (const grupo of component.grupos) {
        expect(grupo.titulo).toBeTruthy();
        expect(grupo.etiqueta).toBeTruthy();
        expect(grupo.descripcion).toBeTruthy();
        expect(grupo.helpers.length).toBeGreaterThan(0);
        for (const helper of grupo.helpers) {
          expect(helper.nombre).toBeTruthy();
          expect(helper.firma).toBeTruthy();
          expect(helper.descripcion).toBeTruthy();
        }
      }
    });

    it('should only document exports that exist in docs/utils/utils.ts', () => {
      const exportados = Object.keys(docsUtils);
      const nombres = component.grupos
        .flatMap((g) => g.helpers)
        .flatMap((h) => h.nombre.split(' / '))
        .filter((n) => /^[A-Za-z_]+$/.test(n));
      expect(nombres.length).toBeGreaterThan(0);
      for (const nombre of nombres) {
        expect(exportados).toContain(nombre);
      }
    });

    it('should document every exported helper function', () => {
      const helpersDocumentados = new Set(
        component.grupos
          .flatMap((grupo) => grupo.helpers)
          .flatMap((helper) => helper.nombre.split(/\s*\/\s*/))
          .filter((nombre) => /^[A-Za-z_]+$/.test(nombre)),
      );
      const helpersExportados = Object.entries(docsUtils)
        .filter(([, value]) => typeof value === 'function')
        .map(([nombre]) => nombre);

      expect(
        helpersExportados.filter((nombre) => !helpersDocumentados.has(nombre)),
      ).toEqual([]);
    });
  });

  describe('renderizado', () => {
    it('should render English titles and helper descriptions', () => {
      fixture.componentRef.setInput('locale', 'en');
      fixture.detectChanges();

      const texto = host.textContent ?? '';
      expect(texto).toContain('Documentation utilities');
      expect(texto).toContain('General constants');
      expect(texto).toContain(
        'Each helper returns a Markdown string used in parameters.docs.description.component',
      );
      expect(texto).toContain('Capitalizes the first letter');
    });

    it('should render the title and subtitle', () => {
      const texto = host.textContent ?? '';
      expect(texto).toContain('Utilidades de documentación');
      expect(texto).toContain('docs/utils/utils.ts');
    });

    it('should render one card per group with its anchor id', () => {
      const cards = Array.from(host.querySelectorAll('bmb-card'));
      expect(cards.map((c) => c.getAttribute('id'))).toEqual(
        component.gruposOrdenados.map((g) => g.id),
      );
    });

    it('should render the badge and title of each group', () => {
      const texto = host.textContent ?? '';
      for (const grupo of component.grupos) {
        expect(texto).toContain(grupo.etiqueta);
        expect(texto).toContain(grupo.titulo);
      }
    });

    it('should render the name, signature and description of each helper', () => {
      const texto = host.textContent ?? '';
      for (const helper of component.grupos.flatMap((g) => g.helpers)) {
        expect(texto).toContain(helper.nombre);
        expect(texto).toContain(helper.descripcion);
      }
    });

    it('should render every signature inside a code element', () => {
      const firmas = Array.from(host.querySelectorAll('code')).map((c) =>
        c.textContent?.trim(),
      );
      const total = component.grupos.flatMap((g) => g.helpers).length;
      expect(firmas).toHaveLength(total);
    });
  });

  describe('layout', () => {
    it('should apply not-content to the root to avoid Starlight margins', () => {
      expect(host.querySelector('div.not-content')).not.toBeNull();
    });

    it('should use a vertical layout as the root container', () => {
      const raiz = host.querySelector('div.not-content') as HTMLElement;
      expect(raiz.classList).toContain('bmb_vertical-layout');
      expect(raiz.classList).toContain('bmb_gap-l');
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

    it('should lay out the group cards in two columns on large screens', () => {
      for (const card of Array.from(host.querySelectorAll('bmb-card'))) {
        expect(card.classList).toContain('bmb_layout-item');
        expect(card.classList).toContain('bmb_col-sm-4');
        expect(card.classList).toContain('bmb_col-lg-6');
        expect(card.parentElement?.classList).toContain('bmb_layout');
      }
    });

    it('should stack the helpers of each card as vertical layout items', () => {
      const helper = host.querySelector('.helper') as HTMLElement;
      expect(helper.classList).toContain('bmb_vertical-layout-item');
      expect(helper.parentElement?.classList).toContain('bmb_vertical-layout');
    });
  });
});
