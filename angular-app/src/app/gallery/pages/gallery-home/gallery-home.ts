import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  BmbContainerButtonComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbTitleContentComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';
import {
  GALLERY_SECTIONS,
  galleryItemUrl,
  galleryItemsBySection,
} from '../../gallery-catalog';

@Component({
  selector: 'app-gallery-home',
  imports: [
    BmbContainerButtonComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbTitleContentComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './gallery-home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryHome {
  readonly sections = GALLERY_SECTIONS.map((section) => ({
    ...section,
    items: galleryItemsBySection(section.id),
  }));

  readonly itemUrl = galleryItemUrl;
}
