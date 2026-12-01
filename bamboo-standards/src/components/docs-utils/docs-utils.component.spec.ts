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

  describe('data', () => {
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

      expect(component.orderedSections.map((group) => group.id)).toEqual(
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
      const ids = component.sections.map((section) => section.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('should have complete data in every group and helper', () => {
      for (const section of component.sections) {
        expect(section.title).toBeTruthy();
        expect(section.label).toBeTruthy();
        expect(section.description).toBeTruthy();
        expect(section.helpers.length).toBeGreaterThan(0);
        for (const helper of section.helpers) {
          expect(helper.name).toBeTruthy();
          expect(helper.signature).toBeTruthy();
          expect(helper.description).toBeTruthy();
        }
      }
    });

    it('should only document exports that exist in docs/utils/utils.ts', () => {
      const exports = Object.keys(docsUtils);
      const helperNames = component.sections
        .flatMap((section) => section.helpers)
        .flatMap((helper) => helper.name.split(' / '))
        .filter((helperName) => /^[A-Za-z_]+$/.test(helperName));
      expect(helperNames.length).toBeGreaterThan(0);
      for (const helperName of helperNames) {
        expect(exports).toContain(helperName);
      }
    });

    it('should document every exported helper function', () => {
      const documentedHelpers = new Set(
        component.sections
          .flatMap((section) => section.helpers)
          .flatMap((helper) => helper.name.split(/\s*\/\s*/))
          .filter((helperName) => /^[A-Za-z_]+$/.test(helperName)),
      );
      const exportedHelpers = Object.entries(docsUtils)
        .filter(([, value]) => typeof value === 'function')
        .map(([exportName]) => exportName);

      expect(
        exportedHelpers.filter(
          (helperName) => !documentedHelpers.has(helperName),
        ),
      ).toEqual([]);
    });
  });

  describe('rendering', () => {
    it('should render English titles and helper descriptions', () => {
      fixture.componentRef.setInput('locale', 'en');
      fixture.detectChanges();

      const textContent = host.textContent ?? '';
      expect(textContent).toContain('Documentation utilities');
      expect(textContent).toContain('General constants');
      expect(textContent).toContain(
        'Each helper returns a Markdown string used in parameters.docs.description.component',
      );
      expect(textContent).toContain('Capitalizes the first letter');
    });

    it('should render the title and subtitle', () => {
      const textContent = host.textContent ?? '';
      expect(textContent).toContain('Utilidades de documentación');
      expect(textContent).toContain('docs/utils/utils.ts');
    });

    it('should render one card per group with its anchor id', () => {
      const cards = Array.from(host.querySelectorAll('bmb-card'));
      expect(cards.map((card) => card.getAttribute('id'))).toEqual(
        component.orderedSections.map((section) => section.id),
      );
    });

    it('should render the badge and title of each group', () => {
      const textContent = host.textContent ?? '';
      for (const section of component.sections) {
        expect(textContent).toContain(section.label);
        expect(textContent).toContain(section.title);
      }
    });

    it('should render the name, signature and description of each helper', () => {
      const textContent = host.textContent ?? '';
      for (const helper of component.sections.flatMap(
        (section) => section.helpers,
      )) {
        expect(textContent).toContain(helper.name);
        expect(textContent).toContain(helper.description);
      }
    });

    it('should render every signature inside a code element', () => {
      const signatures = Array.from(host.querySelectorAll('code')).map((code) =>
        code.textContent?.trim(),
      );
      const total = component.sections.flatMap(
        (section) => section.helpers,
      ).length;
      expect(signatures).toHaveLength(total);
    });
  });

  describe('layout', () => {
    it('should apply not-content to the root to avoid Starlight margins', () => {
      expect(host.querySelector('div.not-content')).not.toBeNull();
    });

    it('should use a vertical layout as the root container', () => {
      const root = host.querySelector('div.not-content') as HTMLElement;
      expect(root.classList).toContain('bmb_vertical-layout');
      expect(root.classList).toContain('bmb_gap-l');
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

    it('should stack the group cards as vertical layout items', () => {
      for (const card of Array.from(host.querySelectorAll('bmb-card'))) {
        expect(card.classList).toContain('bmb_vertical-layout-item');
        expect(card.parentElement?.classList).toContain('bmb_vertical-layout');
      }
    });

    it('should stack the helpers of each card as vertical layout items', () => {
      const helper = host.querySelector('.helper') as HTMLElement;
      expect(helper.classList).toContain('bmb_vertical-layout-item');
      expect(helper.parentElement?.classList).toContain('bmb_vertical-layout');
    });
  });
});
