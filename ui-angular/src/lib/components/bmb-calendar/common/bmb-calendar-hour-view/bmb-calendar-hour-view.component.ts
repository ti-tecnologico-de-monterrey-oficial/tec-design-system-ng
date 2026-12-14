import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  OnChanges,
  ViewEncapsulation,
} from '@angular/core';
import { DateTime } from 'luxon';
import { hourViewCreateHoursRows } from '../../../../_shared/logic/components/calendar-view';
import { getUUID } from '../../../../_shared/logic/utils';
import type { IBmbCalendarEvent } from '../../../../_shared/types/components/calendar';

@Component({
  selector: 'bmb-calendar-hour-view',
  standalone: true,
  imports: [],
  templateUrl: './bmb-calendar-hour-view.component.html',
  styleUrl: './bmb-calendar-hour-view.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class BmbCalendarHourViewComponent implements OnChanges, AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);

  events = input<IBmbCalendarEvent[]>([]);

  scrollToHour = DateTime.now().hour - 1;
  uuid = getUUID();
  hours = this.createHoursRows();

  createHoursRows() {
    return hourViewCreateHoursRows();
  }

  ngAfterViewInit() {
    const startElement = document.getElementById(
      `bmbCalendarHourViewHour_${this.uuid}_${this.scrollToHour}`,
    );
    const scrollContainer = startElement
      ? this.getScrollContainer(startElement)
      : null;
    if (!startElement || !scrollContainer) return;

    const scrollToStart = () => {
      const offset =
        startElement.getBoundingClientRect().top -
        scrollContainer.getBoundingClientRect().top;
      scrollContainer.scrollTo({
        top: scrollContainer.scrollTop + offset,
        behavior: 'smooth',
      });
    };

    if (this.isScrollable(scrollContainer)) {
      scrollToStart();
      return;
    }
    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      if (!this.isScrollable(scrollContainer)) return;
      observer.disconnect();
      scrollToStart();
    });
    observer.observe(scrollContainer);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  private isScrollable(element: HTMLElement): boolean {
    return element.scrollHeight > element.clientHeight;
  }

  private getScrollContainer(element: HTMLElement): HTMLElement | null {
    let parent = element.parentElement;
    while (parent && !parent.classList.contains('bmb_calendar')) {
      const { overflowY } = getComputedStyle(parent);
      if (overflowY === 'auto' || overflowY === 'scroll') return parent;
      parent = parent.parentElement;
    }
    return null;
  }

  ngOnChanges(): void {
    this.hours = this.createHoursRows();
  }
}
