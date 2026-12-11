import { TestBed } from '@angular/core/testing';
import { QaDesignComponent } from './qa-design.component';

describe('QaDesignComponent', () => {
  for (const locale of ['es', 'en'] as const) {
    it(`keeps the exercise, evidence and real-audit guidance in ${locale}`, async () => {
      await TestBed.configureTestingModule({
        imports: [QaDesignComponent],
      }).compileComponents();
      const fixture = TestBed.createComponent(QaDesignComponent);
      fixture.componentInstance.locale = locale;
      fixture.detectChanges();
      const host: HTMLElement = fixture.nativeElement;
      expect(host.querySelectorAll('bmb-card')).toHaveLength(6);
      expect(host.querySelectorAll('bmb-image')).toHaveLength(2);
      expect(host.textContent).toContain('qa-design:smoke -- --keep-report');
      expect(host.textContent).toContain('FIGMA_ACCESS_TOKEN');
      expect(host.textContent).toContain(
        locale === 'es'
          ? 'referencia Figma simulada'
          : 'simulated Figma reference',
      );
      expect(
        host.querySelector('bmb-text-link a[href$="/examples/qa/ejemplo-qa.pdf"]'),
      ).toBeTruthy();
      expect(
        host.querySelector(
          `bmb-text-link a[href$="${locale === 'en' ? '/en' : ''}/guides/branches-and-pr-workflows/"]`,
        ),
      ).toBeTruthy();
      expect(host.querySelectorAll('table')).toHaveLength(3);
    });
  }
});
