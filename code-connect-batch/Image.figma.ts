// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=9258-67822
// source=ui-angular/src/lib/components/bmb-image/bmb-image.component.ts
// component=BmbImageComponent
import figma from 'figma'

const instance = figma.selectedInstance
const variantBoolean = { false: false, true: true }
const isBlurredBackdrop = instance.getEnum('isBlurredBackdrop', variantBoolean)
const carousel = instance.getEnum('carousel', variantBoolean)
const autoplay = instance.getEnum('autoplay', variantBoolean)
const showCaption = instance.getBoolean('showCaption')
const borderRadius = instance.getEnum('borderRadius', { none: 'none', m: 'm' })
const ratio = instance.getEnum('ratio', {
  '1/1': '1/1',
  '4/3': '4/3',
  '3/4': '3/4',
  '16/9': '16/9',
  '9/16': '9/16',
})
const animation = instance.getEnum('animation', {
  fade: 'fade',
  parallax: 'parallax',
  'parallax-fade': 'parallax-fade',
})

export default {
  example: figma.code`<script lang="ts">
export class ExampleComponent {
  handleImageClick(event: Parameters<BmbImageComponent['imageClick']['emit']>[0]): void {
    console.info('imageClick', event);
  }

  handleImageNotFoundError(): void {
    console.info('imageNotFoundError');
  }

  images: BmbImageItem[] | null = [
    {
      src: './assets/doc/bmb-image/photo-fruits.svg',
      mobileSrc: './assets/doc/bmb-image/photo-cats.svg',
      alt: 'Image 1',
    },
    {
      src: './assets/doc/bmb-image/photo-1.svg',
      mobileSrc: './assets/doc/bmb-image/photo-1.svg',
      alt: 'Image 2',
    },
    {
      src: './assets/doc/bmb-image/photo-2.svg',
      alt: 'Image 3',
    },
  ];
}
</script>

<bmb-image
  (imageClick)="handleImageClick($event)"
  (imageNotFoundError)="handleImageNotFoundError()"
  [autoplay]="${carousel && autoplay ? true : false}"
  [autoplayInterval]="5000"
  src="./assets/doc/bmb-image/photo-fruits.svg"
  mobileSrc="./assets/doc/bmb-image/photo-cats.svg"
  width="clamp(200px, 100%, calc(50dvw - 3rem))"
  ratio="${ratio ?? '1/1'}"
  borderRadius="${borderRadius ?? 'm'}"
  loading="lazy"
  [enableZoom]="false"
  [isBlurredBackdrop]="${isBlurredBackdrop ?? false}"
  [showCaption]="${showCaption ?? false}"
  [images]="${carousel ? 'images' : 'null'}"
  ${carousel && animation ? figma.code`animation="${animation}"` : figma.code``}
  objectFit="cover"
  [avoidEncoding]="false"
  [enableCursorPointer]="false"
  [hasBackdrop]="false"
/>`,
  imports: [
    "import type { BmbImageItem } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
    "import { BmbImageComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
  ],
  id: 'bmb-image',
  metadata: { nestable: true },
}
