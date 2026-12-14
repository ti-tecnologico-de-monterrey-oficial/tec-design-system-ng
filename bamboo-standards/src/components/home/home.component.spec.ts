import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BmbLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout.directive';
import { BmbLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout-item.directive';
import { BmbVerticalLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout.directive';
import { BmbVerticalLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout-item.directive';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let component: HomeComponent;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('data', () => {
    it('should define four featured cards', () => {
      expect(component.featuredItems).toHaveLength(4);
    });

    it('should have complete data and internal links in every featured card', () => {
      for (const card of component.featuredItems) {
        expect(card.category).toBeTruthy();
        expect(card.title).toBeTruthy();
        expect(card.description).toBeTruthy();
        expect(card.linkLabel).toBeTruthy();
        expect(card.href.startsWith('/')).toBe(true);
      }
    });

    it('should use unique titles in featured cards', () => {
      const titles = component.featuredItems.map((card) => card.title);
      expect(new Set(titles).size).toBe(titles.length);
    });

    it('should link to the branch flow guide', () => {
      expect(component.featuredItems.map((card) => card.href)).toContain(
        '/guides/branches-and-pr-workflows/',
      );
    });

    it('should provide access to the QA walkthrough', () => {
      expect(component.featuredItems.map((card) => card.href)).toContain(
        '/guides/qa-design/',
      );
      expect(host.textContent).toContain('Ver ejemplo de QA');
    });

    it('should define external resources opening in a new tab', () => {
      expect(component.resources.length).toBeGreaterThan(0);
      for (const resource of component.resources) {
        expect(resource.href).toMatch(/^https:\/\//);
        expect(resource.target).toBe('_blank');
      }
    });
  });

  describe('rendering', () => {
    it('should render English content and locale-prefixed links', () => {
      fixture.componentRef.setInput('locale', 'en');
      fixture.detectChanges();

      expect(host.textContent).toContain('Bamboo Technical Documentation');
      expect(host.textContent).toContain('Resources');
      expect(component.featuredItems.map((card) => card.href)).toContain(
        '/en/guides/branches-and-pr-workflows/',
      );
      expect(host.textContent).toContain('Try the QA example');
      expect(
        host.querySelector(
          'a[href="' + window.location.origin + '/en/guides/qa-design/"]',
        ),
      ).not.toBeNull();
    });

    it('should render the main title', () => {
      expect(host.textContent).toContain('Documentación técnica de Bamboo');
    });

    it('should render one card per featured item', () => {
      expect(host.querySelectorAll('bmb-card')).toHaveLength(
        component.featuredItems.length,
      );
    });

    it('should render the title and badge of each card', () => {
      const textContent = host.textContent ?? '';
      for (const card of component.featuredItems) {
        expect(textContent).toContain(card.title);
        expect(textContent).toContain(card.category);
      }
    });

    it('should render the resources section with all resources', () => {
      const textContent = host.textContent ?? '';
      expect(textContent).toContain('Recursos');
      for (const resource of component.resources) {
        expect(textContent).toContain(resource.title);
        expect(textContent).toContain(resource.description);
      }
    });

    it('should render a text link for each card and resource', () => {
      expect(host.querySelectorAll('bmb-text-link')).toHaveLength(
        component.featuredItems.length + component.resources.length,
      );
    });

    it('should render a divider separating sections', () => {
      expect(host.querySelectorAll('bmb-divider')).toHaveLength(1);
    });

    it('should render internal links as real anchors (no router in Astro)', () => {
      const linkHrefs = Array.from(
        host.querySelectorAll('bmb-text-link a'),
      ).map((a) => a.getAttribute('href'));
      for (const card of component.featuredItems) {
        expect(linkHrefs).toContain(component.absoluteHref(card.href));
      }
    });

    it('should open internal links in the same tab', () => {
      const anchor = host.querySelector(
        'bmb-card bmb-text-link a',
      ) as HTMLAnchorElement;
      expect(anchor.getAttribute('target')).toBe('_self');
    });

    it('should open external links in a new tab safely', () => {
      const externalLink = Array.from(
        host.querySelectorAll('bmb-text-link a'),
      ).find((a) =>
        a.getAttribute('href')?.startsWith('https://starlight'),
      ) as HTMLAnchorElement;
      expect(externalLink.getAttribute('target')).toBe('_blank');
      expect(externalLink.getAttribute('rel')).toContain('noopener');
    });
  });

  describe('absoluteHref', () => {
    it('should resolve a path against the current origin', () => {
      expect(component.absoluteHref('/guides/example/')).toBe(
        `${window.location.origin}/guides/example/`,
      );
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

    it('should render the featured cards as items of a horizontal layout', () => {
      const cards = fixture.debugElement.queryAll(By.css('bmb-card'));
      for (const card of cards) {
        expect(card.injector.get(BmbLayoutItemDirective)).toBeTruthy();
        expect(card.nativeElement.parentElement.classList).toContain(
          'bmb_layout',
        );
      }
    });

    it('should fit four cards on large screens and use full width on mobile', () => {
      const card = fixture.debugElement.query(By.css('bmb-card'));
      const item = card.injector.get(BmbLayoutItemDirective);
      expect(item.colSm()).toBe(4);
      expect(item.colLg()).toBe(3);
      expect(card.nativeElement.classList).toContain('bmb_col-sm-4');
      expect(card.nativeElement.classList).toContain('bmb_col-lg-3');
    });

    it('should render resources in two columns on large screens', () => {
      const items = fixture.debugElement
        .queryAll(By.directive(BmbLayoutItemDirective))
        .filter((d) => d.nativeElement.tagName === 'DIV');
      expect(items).toHaveLength(component.resources.length);
      for (const item of items) {
        expect(item.nativeElement.classList).toContain('bmb_col-lg-6');
      }
    });

    it('should mark the sections of the root layout as vertical items', () => {
      const root = host.querySelector('div.not-content') as HTMLElement;
      const items = Array.from(root.children).filter((element) =>
        element.classList.contains('bmb_vertical-layout-item'),
      );
      expect(items.length).toBe(root.children.length);
    });
  });
});
