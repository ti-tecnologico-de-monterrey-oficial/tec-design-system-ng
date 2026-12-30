import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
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
} from 'ui-angular';
import { GALLERY_CATEGORIES } from '../../gallery-catalog';

@Component({
  selector: 'app-gallery-home',
  imports: [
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
  readonly showButtonDemo = signal(false);
  readonly categories = GALLERY_CATEGORIES;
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
      link: '/buscar',
    },
  ];
}
