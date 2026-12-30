import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BmbImageComponent } from './bmb-image.component';
import { ComponentRef } from '@angular/core';
import type { BmbImageItem } from '../../_shared/types/components/image';

describe('BmbImageComponent', () => {
  let component: BmbImageComponent;
  let fixture: ComponentFixture<BmbImageComponent>;
  let componentRef: ComponentRef<BmbImageComponent>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(BmbImageComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows caption text only when enabled and preserves the image alt', () => {
    const host: HTMLElement = fixture.nativeElement;
    componentRef.setInput('alt', 'Imagen de usuario');
    fixture.detectChanges();
    expect(host.querySelector('bmb-simple-text')).toBeNull();

    componentRef.setInput('showCaption', true);
    fixture.detectChanges();
    expect(host.querySelector('bmb-simple-text')?.textContent).toContain(
      'Imagen de usuario',
    );
    expect(host.querySelector('img')?.alt).toBe('Imagen de usuario');

    componentRef.setInput('alt', '  ');
    fixture.detectChanges();
    expect(host.querySelector('bmb-simple-text')).toBeNull();
  });

  it('renders caption markup as plain text and hides duplicate text from assistive technology', () => {
    const text = '<strong>Fresh fruit</strong>';
    componentRef.setInput('alt', text);
    componentRef.setInput('showCaption', true);
    fixture.detectChanges();
    const caption = fixture.nativeElement.querySelector('.bmb_image-caption');
    expect(caption.textContent.trim()).toBe(text);
    expect(caption.querySelector('strong')).toBeNull();
    expect(caption.getAttribute('aria-hidden')).toBe('true');
  });

  it('updates the caption with the slide and removes the overlay when disabled', () => {
    const host: HTMLElement = fixture.nativeElement;
    const caption = () => host.querySelector('.bmb_image-caption');
    componentRef.setInput('images', [
      { src: 'one.jpg', alt: 'One' },
      { src: 'two.jpg', alt: 'Two' },
    ]);
    componentRef.setInput('showCaption', true);
    fixture.detectChanges();
    expect(caption()?.textContent?.trim()).toBe('One');
    component.next();
    fixture.detectChanges();
    expect(caption()?.textContent?.trim()).toBe('Two');
    componentRef.setInput('showCaption', false);
    fixture.detectChanges();
    expect(caption()).toBeNull();
  });

  it('should have default values for inputs', () => {
    expect(component.src()).toBe('');
    expect(component.mobileSrc()).toBeUndefined();
    expect(component.alt()).toBe('');
    expect(component.showCaption()).toBe(false);
    expect(component.width()).toBe('100%');
    expect(component.ratio()).toBeUndefined();
    expect(component.borderRadius()).toBe('m');
    expect(component.loading()).toBe('lazy');
    expect(component.enableZoom()).toBe(false);
    expect(component.isBlurredBackdrop()).toBeUndefined();
  });

  it('should return correct classes based on inputs', () => {
    componentRef.setInput('borderRadius', 'l');
    componentRef.setInput('enableZoom', true);
    fixture.detectChanges();

    const classes = component.getClasses();
    expect(classes).toContain('bmb_radius-l');
    expect(classes).toContain('bmb_image-figure-zoom');
  });

  it('should apply an individual radius to each corner', () => {
    componentRef.setInput('borderRadius', {
      topLeft: '0',
      topRight: 's',
      bottomRight: 'l',
      bottomLeft: 'xl',
    });
    fixture.detectChanges();

    expect(component.getClasses()).not.toContain('bmb_radius-0');
    expect(component.getImageContainerStyle()).toEqual({
      'border-top-left-radius': 'var(--bmb-radius-0)',
      'border-top-right-radius': 'var(--bmb-radius-s)',
      'border-bottom-right-radius': 'var(--bmb-radius-l)',
      'border-bottom-left-radius': 'var(--bmb-radius-xl)',
    });
  });

  it('should return correct classes when zoom is disabled', () => {
    componentRef.setInput('borderRadius', 's');
    componentRef.setInput('enableZoom', false);
    fixture.detectChanges();

    const classes = component.getClasses();
    expect(classes).toContain('bmb_radius-s');
    expect(classes).not.toContain('bmb_image-figure-zoom');
  });

  it('should detect when it is a carousel', () => {
    const images: BmbImageItem[] = [
      { src: 'image1.jpg', alt: 'Image 1' },
      { src: 'image2.jpg', alt: 'Image 2' },
    ];

    componentRef.setInput('images', images);
    componentRef.setInput('enableZoom', false);
    componentRef.setInput('isBlurredBackdrop', false);
    fixture.detectChanges();

    expect(component.isCarousel()).toBeTrue();
  });

  it('should not be a carousel when zoom is enabled or blurred backdrop is true', () => {
    const images: BmbImageItem[] = [
      { src: 'image1.jpg', alt: 'Image 1' },
      { src: 'image2.jpg', alt: 'Image 2' },
    ];

    componentRef.setInput('images', images);
    componentRef.setInput('enableZoom', true);
    componentRef.setInput('isBlurredBackdrop', false);
    fixture.detectChanges();

    expect(component.isCarousel()).toBeFalse();

    componentRef.setInput('enableZoom', false);
    componentRef.setInput('isBlurredBackdrop', true);
    fixture.detectChanges();

    expect(component.isCarousel()).toBeFalse();
  });

  it('should return currentImage from inputs when not a carousel', () => {
    componentRef.setInput('src', 'simple.jpg');
    componentRef.setInput('mobileSrc', 'simple-mobile.jpg');
    componentRef.setInput('alt', 'Simple');
    componentRef.setInput('images', null);
    fixture.detectChanges();

    const current = component.currentImage();
    expect(current.src).toBe('simple.jpg');
    expect(current.mobileSrc).toBe('simple-mobile.jpg');
    expect(current.alt).toBe('Simple');
  });

  it('should return currentImage from images when it is a carousel', () => {
    const images: BmbImageItem[] = [
      { src: 'image1.jpg', alt: 'Image 1' },
      { src: 'image2.jpg', alt: 'Image 2' },
    ];

    componentRef.setInput('images', images);
    componentRef.setInput('enableZoom', false);
    componentRef.setInput('isBlurredBackdrop', false);
    fixture.detectChanges();

    expect(component.isCarousel()).toBeTrue();
    expect(component.currentImage()).toEqual(images[0]);
  });

  it('should encode URLs correctly', () => {
    componentRef.setInput('src', 'image with space.jpg');
    componentRef.setInput('mobileSrc', 'mobile image.jpg');
    fixture.detectChanges();

    expect(component.encodedURL(component.src())).toBe('image%20with%20space.jpg');
    expect(component.encodedURL(component.mobileSrc()!)).toBe('mobile%20image.jpg');
  });

  it('should navigate to next and previous images in carousel', () => {
    const images: BmbImageItem[] = [
      { src: 'image1.jpg', alt: 'Image 1' },
      { src: 'image2.jpg', alt: 'Image 2' },
      { src: 'image3.jpg', alt: 'Image 3' },
    ];

    componentRef.setInput('images', images);
    componentRef.setInput('enableZoom', false);
    componentRef.setInput('isBlurredBackdrop', false);
    fixture.detectChanges();

    expect(component.currentIndex()).toBe(0);

    component.next();
    expect(component.currentIndex()).toBe(1);

    component.next();
    expect(component.currentIndex()).toBe(2);

    component.next();
    expect(component.currentIndex()).toBe(0);

    component.prev();
    expect(component.currentIndex()).toBe(2);
  });

  it('should not change index when not a carousel', () => {
    componentRef.setInput('images', null);
    fixture.detectChanges();

    const initialIndex = component.currentIndex();
    component.next();
    component.prev();
    expect(component.currentIndex()).toBe(initialIndex);
  });

  it('should emit imageClick on handleImageClick', () => {
    const images: BmbImageItem[] = [
      { src: 'image1.jpg', alt: 'Image 1' },
      { src: 'image2.jpg', alt: 'Image 2' },
    ];

    const spy = jasmine.createSpy('imageClickSpy');
    component.imageClick.subscribe(spy);

    component.handleImageClick(images[1], 1);

    expect(spy).toHaveBeenCalledWith({
      img: images[1],
      index: 1,
      cbParams: {},
    });
  });

  it('should render carousel arrows and call navigation methods on click', () => {
    const images: BmbImageItem[] = [
      { src: 'image1.jpg', alt: 'Image 1' },
      { src: 'image2.jpg', alt: 'Image 2' },
    ];

    const nextSpy = jest.spyOn(component, 'next');
    const prevSpy = jest.spyOn(component, 'prev');

    componentRef.setInput('images', images);
    componentRef.setInput('enableZoom', false);
    componentRef.setInput('isBlurredBackdrop', false);
    fixture.detectChanges();

    const arrows = fixture.nativeElement.querySelectorAll(
      '.bmb_image-arrow bmb-button-icon',
    );
    expect(arrows.length).toBe(2);

    // Disparamos el evento personalizado que el botón emite
    const leftArrow = arrows[0];
    const rightArrow = arrows[1];

    leftArrow.dispatchEvent(
      new CustomEvent('onButtonClick', { bubbles: true }),
    );
    fixture.detectChanges();
    expect(prevSpy).toHaveBeenCalled();

    rightArrow.dispatchEvent(
      new CustomEvent('onButtonClick', { bubbles: true }),
    );
    fixture.detectChanges();
    expect(nextSpy).toHaveBeenCalled();
  });

  it('should render clickable images in carousel and emit on click', () => {
    const images: BmbImageItem[] = [
      { src: 'image1.jpg', alt: 'Image 1' },
      { src: 'image2.jpg', alt: 'Image 2' },
    ];

    componentRef.setInput('images', images);
    componentRef.setInput('enableZoom', false);
    componentRef.setInput('isBlurredBackdrop', false);
    fixture.detectChanges();

    const spy = jasmine.createSpy('imageClickSpy');
    component.imageClick.subscribe(spy);

    const imgs = fixture.nativeElement.querySelectorAll(
      '.bmb_image-figure-images img.bmb_image-figure-image',
    );
    expect(imgs.length).toBe(2);

    imgs[1].click();
    fixture.detectChanges();

    expect(spy).toHaveBeenCalledWith({
      img: images[1],
      index: 1,
      cbParams: {},
    });
  });

  it('should emit imageNotFoundError when image loading fails', () => {
    const spy = jest.spyOn(component.imageNotFoundError, 'emit');
    component.handleImageNotFoundError('broken-image.jpg', new Event('error'));

    expect(spy).toHaveBeenCalled();
  });
});
