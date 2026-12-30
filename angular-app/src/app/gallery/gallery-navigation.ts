import type { SidebarElement } from 'ui-angular';
import {
  GALLERY_SECTIONS,
  galleryItemUrl,
  galleryItemsBySection,
} from './gallery-catalog';

const FIRST_CHILD_ID = 10;

export const galleryNavigation: SidebarElement[][] = [
  [
    { id: 1, icon: 'home', title: 'Inicio', link: '/' },
    ...GALLERY_SECTIONS.map((section, sectionIndex) => ({
      id: sectionIndex + 2,
      icon: section.icon,
      title: section.title,
      children: galleryItemsBySection(section.id).map((item, itemIndex) => ({
        id: FIRST_CHILD_ID * (sectionIndex + 1) + itemIndex,
        icon: item.icon,
        title: item.title,
        link: galleryItemUrl(item),
      })),
    })),
  ],
  [{ id: 4, icon: 'dashboard', title: 'Dashboard', link: '/dashboard' }],
];

export const laboratoryNavigation: SidebarElement[][] = [
  [
    { id: 1, icon: 'home', title: 'Inicio', link: '/' },
    {
      id: 2,
      icon: 'widgets',
      title: 'Componentes',
      link: '/catalogo/componentes',
    },
    {
      id: 3,
      icon: 'dashboard_customize',
      title: 'Organismos',
      link: '/catalogo/organismos',
    },
    { id: 4, icon: 'web', title: 'Plantillas', link: '/catalogo/plantillas' },
    {
      id: 5,
      icon: 'account_tree',
      title: 'Patrones',
      link: '/catalogo/patrones',
    },
  ],
];
