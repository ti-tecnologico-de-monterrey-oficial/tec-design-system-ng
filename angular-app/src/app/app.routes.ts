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
    path: '',
    loadComponent: () =>
      import('./dashboard/dashboard-shell').then((m) => m.DashboardShell),
    loadChildren: () =>
      import('./dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
  },
  { path: '**', redirectTo: '' },
];
