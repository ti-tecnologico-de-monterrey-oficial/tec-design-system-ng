import { TestBed } from '@angular/core/testing';
import { BmbAlertCenterService, BmbCalendarService } from 'ui-angular';
import { DashboardStore } from './dashboard-store';

describe('DashboardStore', () => {
  let store: DashboardStore;
  let calendar: BmbCalendarService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [BmbAlertCenterService, BmbCalendarService, DashboardStore],
    });
    store = TestBed.inject(DashboardStore);
    calendar = TestBed.inject(BmbCalendarService);
  });

  it('seeds the notifications center and the calendar', () => {
    expect(store.alerts().length).toBeGreaterThan(0);
    expect(calendar.getEventList().length).toBeGreaterThan(0);
    expect(store.unreadCount()).toBe(3);
  });

  it('marks a single alert and then every alert as read', () => {
    store.markAsRead('alert-release');
    expect(store.unreadCount()).toBe(2);

    store.markAllAsRead();
    expect(store.unreadCount()).toBe(0);
  });

  it('applies footer events from the notifications center', () => {
    const [alert] = store.alerts();
    store.applyFooterEvent({ event: 'add_archived', alerts: [alert] });

    expect(store.alerts().find(({ id }) => id === alert.id)?.isArchived).toBe(
      true,
    );
    expect(store.activeAlerts().some(({ id }) => id === alert.id)).toBe(false);
  });

  it('schedules a reminder in the calendar and notifies about it', () => {
    const events = calendar.getEventList().length;
    const unread = store.unreadCount();

    store.scheduleReminder('Call the team');

    expect(calendar.getEventList()).toHaveLength(events + 1);
    expect(store.unreadCount()).toBe(unread + 1);
    expect(store.alerts()[0].title).toContain('Call the team');
  });
});
