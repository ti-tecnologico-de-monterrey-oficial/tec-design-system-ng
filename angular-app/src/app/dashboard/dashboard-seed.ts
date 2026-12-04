import { DateTime } from 'luxon';
import type { IBmbCalendarEvent, IBmbDataAlert } from 'ui-angular';

const ALERT_DATE_FORMAT = 'dd/MM/yyyy';

function atHour(day: DateTime, hour: number, minute = 0): string {
  return day.set({ hour, minute, second: 0, millisecond: 0 }).toISO() ?? '';
}

export function createDashboardEvents(
  now: DateTime = DateTime.now(),
): IBmbCalendarEvent[] {
  const today = now.startOf('day');
  const tomorrow = today.plus({ days: 1 });
  const inTwoDays = today.plus({ days: 2 });
  const inFourDays = today.plus({ days: 4 });

  return [
    {
      id: 'evt-design-review',
      title: 'Design system review',
      subtitle: 'Bamboo core team',
      detail: 'Weekly review of new components and organisms.',
      start: atHour(today, 9),
      end: atHour(today, 10, 30),
      type: 'academic',
      calendar: 'academic',
      place: 'Aulas 4 · 302',
    },
    {
      id: 'evt-lunch',
      title: 'Team lunch',
      detail: 'Lunch with the front-end guild.',
      start: atHour(today, 13),
      end: atHour(today, 14),
      type: 'life',
      calendar: 'life',
    },
    {
      id: 'evt-angular-workshop',
      title: 'Angular signals workshop',
      subtitle: 'Front-end guild',
      detail: 'Hands-on session about signals, inputs and models.',
      start: atHour(tomorrow, 11),
      end: atHour(tomorrow, 13),
      type: 'events',
      calendar: 'events',
      place: 'Biblioteca · Sala B',
    },
    {
      id: 'evt-release',
      title: 'ui-angular release',
      detail: 'Publish the new version of the component library.',
      start: atHour(inTwoDays, 16),
      end: atHour(inTwoDays, 17),
      type: 'save_the_date',
      calendar: 'save_the_date',
    },
    {
      id: 'evt-accessibility',
      title: 'Accessibility audit',
      subtitle: 'QA',
      detail: 'Audit keyboard navigation for the calendar and alert center.',
      start: atHour(inFourDays, 10),
      end: atHour(inFourDays, 12),
      type: 'academic',
      calendar: 'academic',
    },
  ];
}

export function createDashboardAlerts(
  now: DateTime = DateTime.now(),
): IBmbDataAlert[] {
  const date = (days: number) =>
    now.minus({ days }).toFormat(ALERT_DATE_FORMAT);

  return [
    {
      id: 'alert-release',
      title: 'New ui-angular version available',
      description: [
        { type: 'title', text: 'Release notes' },
        {
          type: 'paragraph',
          text: 'The calendar and notifications center received visual and accessibility fixes.',
        },
        {
          type: 'link',
          text: 'Open the sandbox',
          href: '/sandbox',
        },
      ],
      date: date(0),
      time: '09:15',
      type: 'release',
      tags: [{ text: 'Release', color: 'brand' }],
      isRead: false,
      isFavorite: true,
      isArchived: false,
    },
    {
      id: 'alert-workshop',
      title: 'Angular signals workshop tomorrow',
      description: [
        {
          type: 'paragraph',
          text: 'Remember to bring your laptop with the repository already installed.',
        },
      ],
      date: date(0),
      time: '08:00',
      type: 'event',
      tags: [{ text: 'Event', color: 'info' }],
      isRead: false,
      isFavorite: false,
      isArchived: false,
    },
    {
      id: 'alert-review',
      title: 'Pull request waiting for review',
      description: [
        {
          type: 'paragraph',
          text: 'DS01-3820 needs a review before it can be merged into develop.',
        },
      ],
      date: date(2),
      time: '17:40',
      type: 'review',
      isRead: false,
      isFavorite: false,
      isArchived: false,
    },
    {
      id: 'alert-figma',
      title: 'Figma library updated',
      description: [
        {
          type: 'paragraph',
          text: 'The organisms page in Figma has new variants for the calendar header.',
        },
      ],
      date: date(9),
      time: '12:00',
      type: 'design',
      isRead: true,
      isFavorite: false,
      isArchived: false,
    },
    {
      id: 'alert-storybook',
      title: 'Storybook deployed',
      description: [
        {
          type: 'paragraph',
          text: 'The documentation site was deployed successfully.',
        },
      ],
      date: date(35),
      time: '10:30',
      type: 'deploy',
      isRead: true,
      isFavorite: false,
      isArchived: true,
    },
  ];
}
