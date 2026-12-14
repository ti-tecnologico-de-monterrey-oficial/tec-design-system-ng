import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { DateTime } from 'luxon';
import {
  BmbCalendarComponent,
  BmbCalendarService,
  BmbHomeCardComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbCalendarEvent,
} from 'ui-angular';

function atHour(day: DateTime, hour: number, minute = 0): string {
  return day.set({ hour, minute, second: 0, millisecond: 0 }).toISO() ?? '';
}

function createEvents(now: DateTime): IBmbCalendarEvent[] {
  const today = now.startOf('day');
  const tomorrow = today.plus({ days: 1 });
  const inTwoDays = today.plus({ days: 2 });

  return [
    {
      id: 'evento-clase',
      title: 'Aplicación de procesos de conservación',
      subtitle: 'Clase',
      detail: 'Sesión semanal del curso.',
      start: atHour(today, 9),
      end: atHour(today, 10, 30),
      type: 'academic',
      calendar: 'academic',
      place: 'Aulas IV · 407',
    },
    {
      id: 'evento-comida',
      title: 'Comida con el equipo',
      detail: 'Comida en la cafetería central.',
      start: atHour(today, 13),
      end: atHour(today, 14),
      type: 'life',
      calendar: 'life',
    },
    {
      id: 'evento-taller',
      title: 'Taller de innovación',
      subtitle: 'Semana i',
      detail: 'Trabajo práctico por equipos.',
      start: atHour(tomorrow, 11),
      end: atHour(tomorrow, 13),
      type: 'events',
      calendar: 'events',
      place: 'Biblioteca · Sala B',
    },
    {
      id: 'evento-entrega',
      title: 'Entrega de proyecto final',
      detail: 'Sube tu proyecto a la plataforma del curso.',
      start: atHour(inTwoDays, 16),
      end: atHour(inTwoDays, 17),
      type: 'save_the_date',
      calendar: 'save_the_date',
    },
  ];
}

@Component({
  selector: 'app-calendario-example',
  imports: [
    BmbCalendarComponent,
    BmbHomeCardComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  providers: [BmbCalendarService],
  host: { class: 'bmb_template-single-home-card-fill' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div bmbVerticalLayout layoutHeight="100%">
      <bmb-home-card
        bmbVerticalLayoutItem
        [rowGrow]="1"
        componentTitle="Calendario"
        subtitle="Mi horario"
        icon="calendar_today"
        bgIconAppearance="blue-primary"
        [showRightButton]="false"
        contentPadding="s"
      >
        <div bmbVerticalLayout layoutHeight="100%">
          <bmb-calendar
            bmbVerticalLayoutItem
            [rowGrow]="1"
            calendarTimezone="America/Mexico_City"
            clientTimezone="America/Mexico_City"
            [showFilterButton]="true"
            [(filters)]="filters"
            height="100%"
          />
        </div>
      </bmb-home-card>
    </div>
  `,
})
export class CalendarioExample {
  private readonly calendar = inject(BmbCalendarService);

  readonly filters = signal<Record<string, boolean>>({});

  constructor() {
    this.calendar.eventList.set(createEvents(DateTime.now()));
  }
}
