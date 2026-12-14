import type { Routes } from '@angular/router';

export const galleryRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Galería | Bamboo',
    loadComponent: () =>
      import('./pages/gallery-home/gallery-home').then((m) => m.GalleryHome),
  },
  {
    path: ':section/:slug',
    title: 'Galería | Bamboo',
    loadComponent: () =>
      import('./pages/gallery-item/gallery-item').then((m) => m.GalleryItemPage),
  },
];
