import type { SidebarElement } from 'ui-angular';
import {
  DASHBOARD_CALENDAR_URL,
  DASHBOARD_NOTIFICATIONS_URL,
  DASHBOARD_OVERVIEW_URL,
} from './dashboard-flow';

export const dashboardNavigation: SidebarElement[][] = [
  [
    { id: 1, icon: 'dashboard', title: 'Inicio', link: DASHBOARD_OVERVIEW_URL },
    {
      id: 2,
      icon: 'calendar_today',
      title: 'Calendario',
      link: DASHBOARD_CALENDAR_URL,
    },
    {
      id: 3,
      icon: 'notifications',
      title: 'Notificaciones',
      link: DASHBOARD_NOTIFICATIONS_URL,
    },
  ],
  [{ id: 4, icon: 'collections_bookmark', title: 'Galería', link: '/' }],
];
