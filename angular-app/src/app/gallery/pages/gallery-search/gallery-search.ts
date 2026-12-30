import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import {
  BmbAccordionComponent,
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
  GALLERY_CATEGORIES,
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
    BmbAccordionComponent,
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
  readonly categoryInfo = computed(() =>
    GALLERY_CATEGORIES.find((category) => category.id === this.category()),
  );
  readonly pageTitle = computed(
    () =>
      this.categoryInfo()?.indexTitle ??
      (this.category() ? 'Categoría no disponible' : 'Resultados de búsqueda'),
  );
  readonly isAccordionIndex = computed(() =>
    ['organismos', 'patrones'].includes(this.category()),
  );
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
    if (this.category() === 'componentes') return [];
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
  readonly indexGroups = computed(() => {
    const items = this.results();
    return [...new Set(items.map((item) => item.group ?? item.title))].map(
      (title) => ({
        title,
        items: items.filter((item) => (item.group ?? item.title) === title),
      }),
    );
  });
  private readonly expandedGroups = signal<Record<string, string[]>>({});
  readonly openGroups = computed(() => {
    const firstGroup = this.indexGroups()[0];
    return (
      this.expandedGroups()[this.category()] ??
      (firstGroup ? [firstGroup.title] : [])
    );
  });

  toggleGroup(title: string): void {
    const category = this.category();
    const groups = this.openGroups();
    this.expandedGroups.update((expanded) => ({
      ...expanded,
      [category]: groups.includes(title)
        ? groups.filter((group) => group !== title)
        : [...groups, title],
    }));
  }
  readonly summary = computed(() => {
    const count = this.results().length;
    const matches = `${count} ${count === 1 ? 'coincidencia' : 'coincidencias'}`;
    if (this.category()) {
      if (this.query())
        return `${matches} para «${this.query()}» en ${this.pageTitle()}`;
      return `${count} ${count === 1 ? 'recurso publicado' : 'recursos publicados'}`;
    }
    if (this.query()) return `${matches} para «${this.query()}»`;
    return `${count} recursos disponibles`;
  });
  readonly emptyMessage = computed(() => {
    if (this.category() && !this.categoryInfo())
      return 'La categoría solicitada no existe.';
    if (
      this.category() === 'componentes' ||
      (this.category() === 'plantillas' && !this.query())
    ) {
      return 'Próximamente: esta categoría todavía no está disponible.';
    }
    return this.category() && !this.query()
      ? 'Todavía no hay recursos publicados en esta categoría.'
      : 'No se encontraron recursos. Prueba con otra búsqueda.';
  });
}
