import type { Routes } from '@angular/router';

export const galleryRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Inicio | Laboratorio Bamboo',
    loadComponent: () =>
      import('./pages/gallery-home/gallery-home').then((m) => m.GalleryHome),
  },
  {
    path: 'buscar',
    title: 'Resultados de búsqueda | Laboratorio Bamboo',
    loadComponent: () =>
      import('./pages/gallery-search/gallery-search').then(
        (m) => m.GallerySearch,
      ),
  },
  {
    path: 'catalogo/:category',
    title: 'Catálogo | Laboratorio Bamboo',
    loadComponent: () =>
      import('./pages/gallery-search/gallery-search').then(
        (m) => m.GallerySearch,
      ),
  },
  {
    path: 'buscar/:query',
    title: 'Búsqueda | Laboratorio Bamboo',
    loadComponent: () =>
      import('./pages/gallery-search/gallery-search').then(
        (m) => m.GallerySearch,
      ),
  },
  {
    path: ':section/:slug',
    title: 'Galería | Bamboo',
    loadComponent: () =>
      import('./pages/gallery-item/gallery-item').then(
        (m) => m.GalleryItemPage,
      ),
  },
];
