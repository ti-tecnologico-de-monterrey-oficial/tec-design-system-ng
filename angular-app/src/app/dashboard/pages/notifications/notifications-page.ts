import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  BmbAlertCenterComponent,
  BmbHomeCardComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbActionHeader,
  type IBmbAlertCenterTabConfig,
  type IBmbAlertEmptyState,
  type IBmbDataAlert,
} from 'ui-angular';
import { DashboardFlow } from '../../dashboard-flow';
import { DashboardStore } from '../../dashboard-store';

@Component({
  selector: 'app-notifications-page',
  imports: [
    BmbAlertCenterComponent,
    BmbHomeCardComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './notifications-page.html',
  host: {
    class:
      'bmb_template-single-home-card-fill bmb_template-single-home-card-centered',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationsPage {
  readonly store = inject(DashboardStore);
  readonly flow = inject(DashboardFlow);

  readonly headerActions: IBmbActionHeader[] = [
    {
      icon: 'done_all',
      tooltipText: 'Marcar todas como leídas',
      action: () => this.store.markAllAsRead(),
    },
  ];

  readonly tabs: IBmbAlertCenterTabConfig[] = [
    { title: 'Notificaciones', isMobile: true, isDesktop: true },
    { title: 'No leídas', isMobile: true, isDesktop: true },
    { title: 'Favoritas', isMobile: false, isDesktop: true },
    { title: 'Archivadas', isMobile: false, isDesktop: true },
  ];

  readonly emptyState: IBmbAlertEmptyState = {
    primaryText: 'Sin notificaciones',
    secondaryText: 'Estás al día.',
    size: 'large',
  };

  handleShowAlert(alert: IBmbDataAlert): void {
    this.store.markAsRead(alert.id);
  }
}
