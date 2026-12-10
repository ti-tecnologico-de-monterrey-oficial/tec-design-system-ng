import type { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'sandbox',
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
