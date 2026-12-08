import type { SidebarElement } from 'ui-angular';

export const dashboardNavigation: SidebarElement[][] = [
  [
    { id: 1, icon: 'dashboard', title: 'Inicio', link: '/' },
    { id: 2, icon: 'calendar_today', title: 'Calendario', link: '/calendar' },
    {
      id: 3,
      icon: 'notifications',
      title: 'Notificaciones',
      link: '/notifications',
    },
  ],
  [{ id: 4, icon: 'science', title: 'Sandbox', link: '/sandbox' }],
];
