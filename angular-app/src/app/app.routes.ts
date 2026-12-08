import type { Route } from '@angular/router';

export const appRoutes: Route[] = [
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
    path: '',
    loadComponent: () =>
      import('./dashboard/dashboard-shell').then((m) => m.DashboardShell),
    loadChildren: () =>
      import('./dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
  },
  { path: '**', redirectTo: '' },
];
