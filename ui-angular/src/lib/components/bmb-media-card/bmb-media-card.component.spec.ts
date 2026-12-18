import { ComponentRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BmbMediaCardComponent } from './bmb-media-card.component';

describe('BmbMediaCardComponent', () => {
  let component: BmbMediaCardComponent;
  let fixture: ComponentFixture<BmbMediaCardComponent>;
  let componentRef: ComponentRef<BmbMediaCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BmbMediaCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BmbMediaCardComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should build classes for the selected appearance', () => {
    componentRef.setInput('type', 'floating');
    componentRef.setInput('borderRadius', 'l');
    componentRef.setInput('enableZoom', true);
    componentRef.setInput('hasBackdrop', true);
    componentRef.setInput('fullmediaCard', true);
    componentRef.setInput('boxShadow', true);

    expect(component.getClasses()).toEqual([
      'bmb_radius-l',
      'bmb_media-card-figure-zoom',
    ]);
    expect(component.getContentClasses()).toEqual([
      'bmb_media-card-content-container-backdrop',
      'bmb_media-card-content-full',
    ]);
    expect(component.getMediaCardClasses(true)).toEqual([
      'bmb_media-card-box-shadow',
      'bmb_media-card-floating',
    ]);
  });

  it('should use configured background colors outside inline mode', () => {
    componentRef.setInput('type', 'floating');
    componentRef.setInput('bgColor', '--containers-main');

    expect(component.getBackgroundColor()).toEqual({
      'background-color': 'rgb(var(--containers-main))',
    });
  });

  it('should add a decorative backdrop with the same desktop and mobile sources', () => {
    const host: HTMLElement = fixture.nativeElement;
    componentRef.setInput('src', '/desktop.jpg');
    componentRef.setInput('mobileSrc', '/mobile.jpg');
    componentRef.setInput('alt', 'Portrait');
    fixture.detectChanges();

    expect(host.querySelector('.bmb_media-card-figure-backdrop')).toBeNull();

    componentRef.setInput('hasBackdrop', true);
    fixture.detectChanges();

    const backdrop = host.querySelector('.bmb_media-card-figure-backdrop');
    const foreground = host.querySelector(
      '.bmb_media-card-figure:not(.bmb_media-card-figure-backdrop)',
    );
    expect(backdrop?.getAttribute('aria-hidden')).toBe('true');
    expect(backdrop?.querySelector('img')?.getAttribute('alt')).toBe('');
    expect(foreground?.querySelector('img')?.getAttribute('alt')).toBe(
      'Portrait',
    );
    for (const figure of [foreground, backdrop]) {
      const sources = Array.from(figure?.querySelectorAll('source') ?? []);
      expect(sources.map((source) => source.getAttribute('srcset'))).toEqual([
        '/desktop.jpg',
        '/mobile.jpg',
      ]);
    }
  });

  it('should preserve the external link and inline content with the backdrop enabled', () => {
    const host: HTMLElement = fixture.nativeElement;
    componentRef.setInput('link', 'https://example.com/');
    componentRef.setInput('componentTitle', 'Conecta');
    componentRef.setInput('hasBackdrop', true);
    fixture.detectChanges();

    const link = host.querySelector('a.bmb_media-card-inline');
    expect(link?.getAttribute('href')).toBe('https://example.com/');
    expect(
      link?.querySelector('.bmb_media-card-content-overlay'),
    ).not.toBeNull();
    expect(link?.querySelector('h1')?.textContent?.trim()).toBe('Conecta');
  });

  it('should preserve external navigation when no backdrop is configured', () => {
    const host: HTMLElement = fixture.nativeElement;
    componentRef.setInput('link', 'https://example.com/');
    fixture.detectChanges();

    expect(
      host.querySelector('a.bmb_media-card-inline')?.getAttribute('href'),
    ).toBe('https://example.com/');
  });

  it('should fall back to isBlurredBackdrop when hasBackdrop is omitted', () => {
    const host: HTMLElement = fixture.nativeElement;
    const selector = '.bmb_media-card-figure-backdrop';
    componentRef.setInput('isBlurredBackdrop', true);
    fixture.detectChanges();
    expect(host.querySelector(selector)).not.toBeNull();

    componentRef.setInput('hasBackdrop', false);
    fixture.detectChanges();
    expect(host.querySelector(selector)).toBeNull();
  });

  it('should warn when the legacy backdrop input is explicitly disabled', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      componentRef.setInput('hasBackdrop', false);
      fixture.detectChanges();
      expect(warn).not.toHaveBeenCalled();

      componentRef.setInput('isBlurredBackdrop', false);
      fixture.detectChanges();
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('Please use "hasBackdrop" instead.'),
      );
    } finally {
      warn.mockRestore();
    }
  });

  it('should emit the click event for an external link using the legacy backdrop input', () => {
    const host: HTMLElement = fixture.nativeElement;
    const onClick = jest.fn();
    component.mediaCardClicked.subscribe(onClick);
    componentRef.setInput('link', 'https://example.com/');
    componentRef.setInput('isBlurredBackdrop', true);
    fixture.detectChanges();

    const card = host.querySelector('section.bmb_media-card-inline');
    const event = new MouseEvent('click', { bubbles: true });
    card?.dispatchEvent(event);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(event);
  });
});
