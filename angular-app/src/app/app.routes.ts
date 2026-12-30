import type { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'pages/image',
    title: 'BmbImage | Bamboo',
    loadComponent: () =>
      import('./pages/image-page/image-page').then((m) => m.ImagePage),
  },
  {
    path: 'template/pdf-js',
    title: 'Document preview',
    loadComponent: () =>
      import('./pages/new/document-preview/document-preview').then(
        (m) => m.DocumentPreview,
      ),
  },
  {
    path: 'reserva-salas',
    title: 'Reserva de salas',
    loadComponent: () =>
      import('./sandbox/sandbox-shell').then((m) => m.SandboxShell),
    loadChildren: () =>
      import('./sandbox.routes').then((m) => m.sandboxRoutes),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard-shell').then((m) => m.DashboardShell),
    loadChildren: () =>
      import('./dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
  },
  {
    path: 'vista-previa/:exampleId',
    title: 'Vista previa | Galería Bamboo',
    loadComponent: () =>
      import('./gallery/pages/example-preview/example-preview').then(
        (m) => m.ExamplePreview,
      ),
  },
  {
    path: '',
    loadComponent: () =>
      import('./gallery/gallery-shell').then((m) => m.GalleryShell),
    loadChildren: () =>
      import('./gallery/gallery.routes').then((m) => m.galleryRoutes),
  },
  { path: '**', redirectTo: '' },
];
