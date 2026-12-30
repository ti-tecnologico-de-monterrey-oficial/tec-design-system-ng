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
  BmbButtonDirective,
  BmbCardComponent,
  BmbCardContentComponent,
  BmbContainerButtonComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbSimpleHeaderComponent,
  BmbSimpleTextComponent,
  BmbTagComponent,
  BmbTextLinkComponent,
  BmbTitleComponent,
  BmbTitleContentComponent,
  BmbToastComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';
import { GALLERY_ITEMS, galleryItemUrl } from '../../gallery-catalog';

@Component({
  selector: 'app-gallery-home',
  imports: [
    BmbContainerButtonComponent,
    BmbButtonDirective,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleHeaderComponent,
    BmbSimpleTextComponent,
    BmbTagComponent,
    BmbTextLinkComponent,
    BmbTitleComponent,
    BmbTitleContentComponent,
    BmbToastComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './gallery-home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryHome {
  private readonly route = inject(ActivatedRoute);
  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  readonly query = computed(
    () =>
      (this.queryParams().get('q') ?? this.params().get('query'))?.trim() ?? '',
  );
  readonly category = computed(() => this.params().get('category') ?? '');
  readonly showCatalog = computed(() => !!this.query() || !!this.category());
  readonly results = computed(() => {
    const query = this.query()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('es');
    return GALLERY_ITEMS.filter((item) => {
      const text = `${item.title} ${item.description} ${item.rules.join(' ')}`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('es');
      return (
        (!this.category() || item.section === this.category()) &&
        text.includes(query)
      );
    });
  });
  readonly showButtonDemo = signal(false);
  readonly categories = [
    {
      title: 'Componentes',
      icon: 'widgets',
      description: 'Controles y elementos básicos de una interfaz.',
    },
    {
      title: 'Organismos',
      icon: 'dashboard_customize',
      description: 'Componentes que trabajan juntos para resolver una tarea.',
    },
    {
      title: 'Plantillas',
      icon: 'web',
      description: 'Estructuras reutilizables para organizar pantallas.',
    },
    {
      title: 'Patrones',
      icon: 'account_tree',
      description: 'Soluciones para decisiones de diseño recurrentes.',
    },
  ];
  readonly examples = [
    {
      title: 'Observa',
      icon: 'visibility',
      description: 'Identifica la regla en una tabla con datos de ejemplo.',
    },
    {
      title: 'Compara',
      icon: 'compare_arrows',
      description: 'Contrasta la solución recomendada con un error común.',
    },
    {
      title: 'Practica',
      icon: 'task_alt',
      description: 'Responde una pregunta y lleva la regla a tu próxima tabla.',
    },
    {
      title: 'Búsqueda con resultado',
      icon: 'manage_search',
      description: 'Patrón · Consulta y coincidencias',
      link: '/buscar/botones',
    },
  ];

  readonly itemUrl = galleryItemUrl;
}
