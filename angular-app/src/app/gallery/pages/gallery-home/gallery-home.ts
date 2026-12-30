import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  BmbBoxIconComponent,
  BmbCardComponent,
  BmbCardContentComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbSimpleTextComponent,
  BmbTagComponent,
  BmbTextLinkComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';
import { GALLERY_CATEGORIES } from '../../gallery-catalog';

@Component({
  selector: 'app-gallery-home',
  imports: [
    BmbBoxIconComponent,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleTextComponent,
    BmbTagComponent,
    BmbTextLinkComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './gallery-home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryHome {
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
      title: 'Consulta',
      icon: 'manage_search',
      description: 'Realiza búsquedas',
      link: '/buscar',
    },
  ];
}
