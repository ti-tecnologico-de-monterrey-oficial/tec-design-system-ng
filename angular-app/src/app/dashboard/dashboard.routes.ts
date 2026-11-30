import type { Routes } from '@angular/router';

export const dashboardRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Dashboard | Bamboo',
    loadComponent: () =>
      import('./pages/overview/overview-page').then((m) => m.OverviewPage),
  },
  {
    path: 'calendar',
    title: 'Calendario | Bamboo',
    loadComponent: () =>
      import('./pages/calendar/calendar-page').then((m) => m.CalendarPage),
  },
  {
    path: 'notifications',
    title: 'Notificaciones | Bamboo',
    loadComponent: () =>
      import('./pages/notifications/notifications-page').then(
        (m) => m.NotificationsPage,
      ),
  },
];
