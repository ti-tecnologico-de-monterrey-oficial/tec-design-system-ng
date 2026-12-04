import { computed, inject, Injectable } from '@angular/core';
import { DateTime } from 'luxon';
import {
  BmbAlertCenterService,
  BmbCalendarService,
  type IBmbAlertCenterFooterEvent,
  type IBmbCalendarEvent,
  type IBmbDataAlert,
} from 'ui-angular';
import { createDashboardAlerts, createDashboardEvents } from './dashboard-seed';

type AlertFlag = 'isRead' | 'isFavorite' | 'isArchived';

const FOOTER_EVENT_CHANGES: Record<
  Exclude<IBmbAlertCenterFooterEvent['event'], 'tags'>,
  [AlertFlag, boolean]
> = {
  add_read: ['isRead', true],
  remove_read: ['isRead', false],
  add_favorite: ['isFavorite', true],
  remove_favorite: ['isFavorite', false],
  add_archived: ['isArchived', true],
  remove_archived: ['isArchived', false],
};

export interface DashboardUpcomingEvent {
  id: string;
  title: string;
  place?: string;
  start: DateTime;
  end: DateTime;
}

@Injectable()
export class DashboardStore {
  private readonly alertCenter = inject(BmbAlertCenterService);
  private readonly calendar = inject(BmbCalendarService);

  readonly alerts = computed(() => this.alertCenter.getAlerts());
  readonly activeAlerts = computed(() =>
    this.alerts().filter((alert) => !alert.isArchived),
  );
  readonly unreadAlerts = computed(() =>
    this.activeAlerts().filter((alert) => !alert.isRead),
  );
  readonly unreadCount = computed(() => this.unreadAlerts().length);
  readonly favoriteCount = computed(
    () => this.activeAlerts().filter((alert) => alert.isFavorite).length,
  );

  readonly events = computed(() => this.calendar.getEventList());
  readonly upcomingEvents = computed<DashboardUpcomingEvent[]>(() => {
    const now = DateTime.now();
    return this.events()
      .map((event) => ({
        id: event.id ?? event.title,
        title: event.title,
        place: event.place,
        start: DateTime.fromISO(event.start),
        end: DateTime.fromISO(event.end),
      }))
      .filter((event) => event.end >= now)
      .sort((a, b) => a.start.toMillis() - b.start.toMillis());
  });
  readonly todayEventCount = computed(() => {
    const today = DateTime.now();
    return this.upcomingEvents().filter((event) =>
      event.start.hasSame(today, 'day'),
    ).length;
  });

  constructor() {
    this.alertCenter.setAlerts(createDashboardAlerts());
    this.calendar.eventList.set(createDashboardEvents());
  }

  markAsRead(id: IBmbDataAlert['id']): void {
    this.alertCenter.updateAlerts(
      this.alerts()
        .filter((alert) => alert.id === id)
        .map((alert) => ({ ...alert, isRead: true })),
    );
  }

  markAllAsRead(): void {
    this.alertCenter.setAlerts(
      this.alerts().map((alert) => ({ ...alert, isRead: true })),
    );
  }

  applyFooterEvent({ event, alerts }: IBmbAlertCenterFooterEvent): void {
    if (event === 'tags') return;
    const [flag, value] = FOOTER_EVENT_CHANGES[event];
    this.alertCenter.updateAlerts(
      alerts.map((alert) => ({ ...alert, [flag]: value })),
    );
  }

  scheduleReminder(title: string): void {
    const start = DateTime.now().plus({ hours: 1 }).startOf('hour');
    const end = start.plus({ minutes: 30 });
    const id = `reminder-${start.toMillis()}`;
    const event: IBmbCalendarEvent = {
      id,
      title,
      detail: 'Reminder created from the dashboard.',
      start: start.toISO() ?? '',
      end: end.toISO() ?? '',
      type: 'save_the_date',
      calendar: 'save_the_date',
    };

    this.calendar.addEvent(event);
    this.alertCenter.setAlerts([
      {
        id,
        title: `Reminder scheduled: ${title}`,
        description: [
          {
            type: 'paragraph',
            text: `Added to your calendar for ${start.toFormat('dd/MM/yyyy HH:mm')}.`,
          },
        ],
        date: DateTime.now().toFormat('dd/MM/yyyy'),
        time: DateTime.now().toFormat('HH:mm'),
        type: 'reminder',
        tags: [{ text: 'Calendar', color: 'success' }],
        isRead: false,
        isFavorite: false,
        isArchived: false,
      },
      ...this.alerts(),
    ]);
  }
}
