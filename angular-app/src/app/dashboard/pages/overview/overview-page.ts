import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  BmbButtonDirective,
  BmbHomeCardComponent,
  BmbIconComponent,
  BmbInteractiveIconComponent,
  BmbInteractiveItemChevronComponent,
  BmbLayoutDirective,
  BmbMultiDotPaginatorComponent,
  BmbMultiDotPaginatorItemComponent,
  BmbSimpleTextComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';
import {
  DASHBOARD_CALENDAR_URL,
  DASHBOARD_NOTIFICATIONS_URL,
  DashboardFlow,
} from '../../dashboard-flow';
import { DashboardStore } from '../../dashboard-store';

@Component({
  selector: 'app-overview-page',
  imports: [
    BmbButtonDirective,
    BmbHomeCardComponent,
    BmbIconComponent,
    BmbInteractiveIconComponent,
    BmbInteractiveItemChevronComponent,
    BmbLayoutDirective,
    BmbMultiDotPaginatorComponent,
    BmbMultiDotPaginatorItemComponent,
    BmbSimpleTextComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './overview-page.html',
  host: { class: 'bmb_template-single-home-card-fill-desktop' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewPage {
  private readonly flow = inject(DashboardFlow);
  readonly store = inject(DashboardStore);

  readonly selectedColumn = signal(0);
  readonly calendarUrl = DASHBOARD_CALENDAR_URL;
  readonly notificationsUrl = DASHBOARD_NOTIFICATIONS_URL;

  readonly notificationsLabel = computed(() => {
    const unread = this.store.unreadCount();
    const favorites = this.store.favoriteCount();
    return `${unread} sin leer · ${favorites} ${favorites === 1 ? 'favorita' : 'favoritas'}`;
  });

  readonly notificationItems = computed(() =>
    this.store.activeAlerts().map((alert) => ({
      id: alert.id,
      title: alert.title,
      detail: [alert.date, alert.time, alert.isRead ? '' : 'Sin leer']
        .filter(Boolean)
        .join(' · '),
    })),
  );

  readonly todayLabel = computed(() => {
    const count = this.store.todayEventCount();
    return `${count} ${count === 1 ? 'evento hoy' : 'eventos hoy'}`;
  });

  readonly agendaItems = computed(() =>
    this.store.upcomingEvents().map((event) => {
      const day = event.start.setLocale('es').toFormat('dd LLL');
      const hours = `${event.start.toFormat('HH:mm')} – ${event.end.toFormat('HH:mm')}`;
      return {
        id: event.id,
        title: event.title,
        detail: [day, hours, event.place].filter(Boolean).join(' · '),
      };
    }),
  );

  openCalendar(): void {
    this.flow.openFullScreen(DASHBOARD_CALENDAR_URL);
  }

  openNotifications(): void {
    this.flow.openFullScreen(DASHBOARD_NOTIFICATIONS_URL);
  }

  scheduleFirstReminder(): void {
    this.flow.openFullScreen(DASHBOARD_CALENDAR_URL, {
      recordatorio: 'nuevo',
    });
  }
}
