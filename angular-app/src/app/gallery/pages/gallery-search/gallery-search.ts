import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import {
  BmbBoxIconComponent,
  BmbCardComponent,
  BmbCardContentComponent,
  BmbDividerComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbSimpleTextComponent,
  BmbTagComponent,
  BmbTextLinkComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';
import {
  GALLERY_COMPONENTS,
  GALLERY_SEARCH_ITEMS,
} from '../../gallery-catalog';

function normalizeSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es');
}

@Component({
  selector: 'app-gallery-search',
  imports: [
    BmbBoxIconComponent,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbDividerComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleTextComponent,
    BmbTagComponent,
    BmbTextLinkComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './gallery-search.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GallerySearch {
  private readonly route = inject(ActivatedRoute);
  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly category = computed(() => this.params().get('category') ?? '');
  private readonly isInitialSearch = computed(
    () =>
      !this.category() &&
      !this.queryParams().has('q') &&
      !this.params().has('query'),
  );
  readonly query = computed(
    () =>
      (this.queryParams().get('q') ?? this.params().get('query'))?.trim() ??
      (this.category() ? '' : 'Button'),
  );
  readonly results = computed(() => {
    if (this.isInitialSearch()) return GALLERY_COMPONENTS;
    const query = normalizeSearch(this.query());
    return GALLERY_SEARCH_ITEMS.filter(
      (item) =>
        (!this.category() || item.section === this.category()) &&
        normalizeSearch(
          `${item.title} ${item.description} ${item.keywords ?? ''}`,
        ).includes(query),
    );
  });
  readonly summary = computed(() => {
    const count = this.results().length;
    const matches = `${count} ${count === 1 ? 'coincidencia' : 'coincidencias'}`;
    if (this.query()) return `${matches} para «${this.query()}»`;
    if (this.category()) return `${matches} en ${this.category()}`;
    return `${count} recursos disponibles`;
  });
}
