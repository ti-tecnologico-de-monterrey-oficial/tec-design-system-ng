import { TestBed } from '@angular/core/testing';
import { QaDesignGuideComponent } from './qa-design-guide.component';

describe('QaDesignGuideComponent', () => {
  it.each([
    ['es', 'Ejecuta el ejemplo', 'enlace del nodo de Figma'],
    ['en', 'Run the example', 'Figma node URL'],
  ])(
    'renders the %s guide and linked examples',
    async (locale, title, phrase) => {
      await TestBed.configureTestingModule({
        imports: [QaDesignGuideComponent],
      }).compileComponents();
      const fixture = TestBed.createComponent(QaDesignGuideComponent);
      fixture.componentRef.setInput('locale', locale);
      fixture.detectChanges();
      const host: HTMLElement = fixture.nativeElement;
      expect(
        Array.from(
          host.querySelectorAll('main > section'),
          (section) => section.id,
        ),
      ).toEqual([
        'run-example',
        'what-it-compares',
        'open-result',
        'review-component',
        'interpret-audit',
        'troubleshooting',
      ]);
      expect(host.querySelector('#run-example')?.textContent).toContain(title);
      expect(host.querySelector('#review-component strong')?.textContent).toBe(
        phrase,
      );
      const links = host.querySelectorAll('figure > a');
      expect(links).toHaveLength(2);
      links.forEach((link, index) => {
        const src = index
          ? '/examples/qa/resultado.png'
          : '/examples/qa/comparacion.png';
        expect(link.getAttribute('href')).toBe(src);
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
        const image = link.querySelector('img');
        expect(image?.getAttribute('src')).toBe(src);
        const caption = link.nextElementSibling?.textContent?.trim();
        expect(caption).toBeTruthy();
        expect(image?.alt).toBe(caption);
      });
    },
  );
});
