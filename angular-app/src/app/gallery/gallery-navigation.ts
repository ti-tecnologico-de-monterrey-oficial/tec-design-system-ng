import type { SidebarElement } from 'ui-angular';
import {
  GALLERY_CATEGORIES,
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
    ...GALLERY_CATEGORIES.map((category, index) => ({
      id: index + 2,
      icon: category.icon,
      title: category.title,
      link: category.link,
    })),
  ],
];
