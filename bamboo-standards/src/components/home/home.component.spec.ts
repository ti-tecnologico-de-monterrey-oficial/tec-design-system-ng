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

  describe('datos', () => {
    it('should define three featured cards', () => {
      expect(component.destacadas).toHaveLength(3);
    });

    it('should have complete data and internal links in every featured card', () => {
      for (const tarjeta of component.destacadas) {
        expect(tarjeta.etiqueta).toBeTruthy();
        expect(tarjeta.titulo).toBeTruthy();
        expect(tarjeta.descripcion).toBeTruthy();
        expect(tarjeta.enlaceTexto).toBeTruthy();
        expect(tarjeta.enlace.startsWith('/')).toBe(true);
      }
    });

    it('should use unique titles in featured cards', () => {
      const titulos = component.destacadas.map((t) => t.titulo);
      expect(new Set(titulos).size).toBe(titulos.length);
    });

    it('should link to the branch flow guide', () => {
      expect(component.destacadas.map((t) => t.enlace)).toContain(
        '/guides/branches-and-pr-workflows/',
      );
    });

    it('should define external resources opening in a new tab', () => {
      expect(component.recursos.length).toBeGreaterThan(0);
      for (const recurso of component.recursos) {
        expect(recurso.enlace).toMatch(/^https:\/\//);
        expect(recurso.target).toBe('_blank');
      }
    });
  });

  describe('renderizado', () => {
    it('should render English content and locale-prefixed links', () => {
      fixture.componentRef.setInput('locale', 'en');
      fixture.detectChanges();

      expect(host.textContent).toContain('Bamboo Technical Documentation');
      expect(host.textContent).toContain('Resources');
      expect(component.destacadas[0].enlace).toBe(
        '/en/guides/branches-and-pr-workflows/',
      );
    });

    it('should render the main title', () => {
      expect(host.textContent).toContain('Documentación técnica de Bamboo');
    });

    it('should render one card per featured item', () => {
      expect(host.querySelectorAll('bmb-card')).toHaveLength(
        component.destacadas.length,
      );
    });

    it('should render the title and badge of each card', () => {
      const texto = host.textContent ?? '';
      for (const tarjeta of component.destacadas) {
        expect(texto).toContain(tarjeta.titulo);
        expect(texto).toContain(tarjeta.etiqueta);
      }
    });

    it('should render the resources section with all resources', () => {
      const texto = host.textContent ?? '';
      expect(texto).toContain('Recursos');
      for (const recurso of component.recursos) {
        expect(texto).toContain(recurso.titulo);
        expect(texto).toContain(recurso.descripcion);
      }
    });

    it('should render a text link for each card and resource', () => {
      expect(host.querySelectorAll('bmb-text-link')).toHaveLength(
        component.destacadas.length + component.recursos.length,
      );
    });

    it('should render a divider separating sections', () => {
      expect(host.querySelectorAll('bmb-divider')).toHaveLength(1);
    });

    it('should render internal links as real anchors (no router in Astro)', () => {
      const hrefs = Array.from(host.querySelectorAll('bmb-text-link a')).map(
        (a) => a.getAttribute('href'),
      );
      for (const tarjeta of component.destacadas) {
        expect(hrefs).toContain(component.enlaceAbsoluto(tarjeta.enlace));
      }
    });

    it('should open internal links in the same tab', () => {
      const ancla = host.querySelector(
        'bmb-card bmb-text-link a',
      ) as HTMLAnchorElement;
      expect(ancla.getAttribute('target')).toBe('_self');
    });

    it('should open external links in a new tab safely', () => {
      const externo = Array.from(host.querySelectorAll('bmb-text-link a')).find(
        (a) => a.getAttribute('href')?.startsWith('https://starlight'),
      ) as HTMLAnchorElement;
      expect(externo.getAttribute('target')).toBe('_blank');
      expect(externo.getAttribute('rel')).toContain('noopener');
    });
  });

  describe('enlaceAbsoluto', () => {
    it('should resolve a path against the current origin', () => {
      expect(component.enlaceAbsoluto('/guides/example/')).toBe(
        `${window.location.origin}/guides/example/`,
      );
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

    it('should render the featured cards as items of a horizontal layout', () => {
      const cards = fixture.debugElement.queryAll(By.css('bmb-card'));
      for (const card of cards) {
        expect(card.injector.get(BmbLayoutItemDirective)).toBeTruthy();
        expect(card.nativeElement.parentElement.classList).toContain(
          'bmb_layout',
        );
      }
    });

    it('should give each card three columns on large screens and full width on mobile', () => {
      const card = fixture.debugElement.query(By.css('bmb-card'));
      const item = card.injector.get(BmbLayoutItemDirective);
      expect(item.colSm()).toBe(4);
      expect(item.colLg()).toBe(4);
      expect(card.nativeElement.classList).toContain('bmb_col-sm-4');
      expect(card.nativeElement.classList).toContain('bmb_col-lg-4');
    });

    it('should render resources in two columns on large screens', () => {
      const items = fixture.debugElement
        .queryAll(By.directive(BmbLayoutItemDirective))
        .filter((d) => d.nativeElement.tagName === 'DIV');
      expect(items).toHaveLength(component.recursos.length);
      for (const item of items) {
        expect(item.nativeElement.classList).toContain('bmb_col-lg-6');
      }
    });

    it('should mark the sections of the root layout as vertical items', () => {
      const raiz = host.querySelector('div.not-content') as HTMLElement;
      const items = Array.from(raiz.children).filter((el) =>
        el.classList.contains('bmb_vertical-layout-item'),
      );
      expect(items.length).toBe(raiz.children.length);
    });
  });
});
