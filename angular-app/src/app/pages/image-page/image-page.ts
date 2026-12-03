import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import {
  BMB_SIZE_NAME_LIST,
  BmbCheckboxComponent,
  BmbContainerComponent,
  BmbDropdownComponent,
  BmbImageComponent,
  BmbInputComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbSimpleTextComponent,
  BmbVerticalLayoutDirective,
  type BmbImageItem,
  type IBmbImageBorderRadius,
  type IBmbImageObjectFit,
  type IBmbMediaCardLoading,
  type SizeNames,
} from 'ui-angular';

const DEFAULT_IMAGE = '/assets/images/placeholders/user-icon-test.svg';
const DEFAULT_SLIDES: BmbImageItem[] = [
  { src: DEFAULT_IMAGE, alt: 'Imagen 1' },
  { src: DEFAULT_IMAGE, alt: 'Imagen 2' },
];

function isImageItem(value: unknown): value is BmbImageItem {
  if (typeof value !== 'object' || value === null) return false;
  return (
    'src' in value &&
    typeof value.src === 'string' &&
    (!('mobileSrc' in value) || typeof value.mobileSrc === 'string') &&
    (!('alt' in value) || typeof value.alt === 'string')
  );
}

@Component({
  selector: 'app-image-page',
  imports: [
    BmbCheckboxComponent,
    BmbContainerComponent,
    BmbDropdownComponent,
    BmbImageComponent,
    BmbInputComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleTextComponent,
    BmbVerticalLayoutDirective,
  ],
  templateUrl: './image-page.html',
  styleUrl: './image-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImagePage {
  readonly textFields = [
    'src',
    'mobileSrc',
    'alt',
    'caption',
    'width',
    'ratio',
  ] as const;
  readonly flags = {
    showCaption: true,
    enableZoom: false,
    isBlurredBackdrop: false,
    avoidEncoding: false,
    enableCursorPointer: false,
    hasBackdrop: false,
    autoplay: false,
  };
  readonly flagFields = Object.keys(this.flags) as (keyof typeof this.flags)[];
  readonly corners = [
    'topLeft',
    'topRight',
    'bottomRight',
    'bottomLeft',
  ] as const;
  readonly sizes = [...BMB_SIZE_NAME_LIST];
  readonly cornerOptions = [
    { name: 'Predeterminado', value: 'default' },
    ...this.sizes.map((size) => ({ name: size, value: size })),
  ];
  readonly values = {
    src: DEFAULT_IMAGE,
    mobileSrc: '',
    alt: 'Imagen de usuario',
    caption: 'Texto de ejemplo',
    width: '100%',
    ratio: '4 / 3',
  };
  readonly minHeight = { s: 'auto', l: 'auto' };
  readonly slidesControl = new FormControl(
    JSON.stringify(DEFAULT_SLIDES, null, 2),
  );
  readonly callbackControl = new FormControl('{}');

  loading: IBmbMediaCardLoading = 'lazy';
  objectFit: IBmbImageObjectFit = 'cover';
  animation: 'fade' | 'parallax' | 'parallax-fade' = 'parallax';
  radius: SizeNames = 'm';
  useCornerRadius = false;
  cornerRadius: IBmbImageBorderRadius = {};
  autoplayInterval = 5000;
  useCarousel = false;
  images: BmbImageItem[] | null = DEFAULT_SLIDES;
  callbackParams: unknown = {};
  imagesError = '';
  callbackError = '';
  lastEvent = 'Sin interacción';

  setCorner(
    corner: keyof IBmbImageBorderRadius,
    radius: SizeNames | undefined,
  ): void {
    this.cornerRadius = { ...this.cornerRadius, [corner]: radius };
  }

  setImages(text: string): void {
    try {
      const value: unknown = JSON.parse(text);
      if (
        value === null ||
        (Array.isArray(value) && value.every(isImageItem))
      ) {
        this.images = value;
        this.imagesError = '';
        this.slidesControl.setErrors(null);
        return;
      }
    } catch {
      // Keep the previous valid slides while the JSON is being edited.
    }
    this.imagesError =
      'Usa null o un arreglo JSON con src y, opcionalmente, mobileSrc y alt.';
    this.slidesControl.setErrors({ invalidImages: true });
  }

  setCallbackParams(text: string): void {
    try {
      this.callbackParams = JSON.parse(text);
      this.callbackError = '';
      this.callbackControl.setErrors(null);
    } catch {
      this.callbackError = 'Ingresa un valor JSON válido.';
      this.callbackControl.setErrors({ invalidJson: true });
    }
  }

  registerClick(event: { index: number; cbParams: unknown }): void {
    this.lastEvent = `imageClick · Índice ${event.index} · callbackParams ${JSON.stringify(event.cbParams)}`;
  }
}
