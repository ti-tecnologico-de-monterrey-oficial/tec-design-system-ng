import type { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { GALLERY_CATEGORIES, findGalleryItem } from './gallery-catalog';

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
    title: (route: ActivatedRouteSnapshot) =>
      `${GALLERY_CATEGORIES.find((category) => category.id === route.paramMap.get('category'))?.indexTitle ?? 'Categoría no disponible'} | Laboratorio Bamboo`,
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
    path: 'patrones/acciones-secundarias-tablas',
    title: 'Acciones secundarias en tablas | Laboratorio Bamboo',
    loadComponent: () =>
      import('./pages/gallery-table-actions/gallery-table-actions').then(
        (m) => m.GalleryTableActionsPage,
      ),
  },
  {
    path: ':section/:slug',
    title: (route: ActivatedRouteSnapshot) =>
      `${findGalleryItem(route.paramMap.get('section') ?? '', route.paramMap.get('slug') ?? '')?.title ?? 'Recurso no disponible'} | Laboratorio Bamboo`,
    loadComponent: () =>
      import('./pages/gallery-item/gallery-item').then(
        (m) => m.GalleryItemPage,
      ),
  },
];
