import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  BmbButtonDirective,
  BmbHomeCardComponent,
  BmbIconComponent,
  BmbInteractiveIconComponent,
  BmbMultiDotPaginatorComponent,
  BmbMultiDotPaginatorItemComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';
import { DashboardFlow } from '../../dashboard-flow';
import { DashboardStore } from '../../dashboard-store';

@Component({
  selector: 'app-overview-page',
  imports: [
    BmbButtonDirective,
    BmbHomeCardComponent,
    BmbIconComponent,
    BmbInteractiveIconComponent,
    BmbMultiDotPaginatorComponent,
    BmbMultiDotPaginatorItemComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './overview-page.html',
  styleUrl: './overview-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewPage {
  private readonly flow = inject(DashboardFlow);
  readonly store = inject(DashboardStore);

  readonly selectedColumn = signal(0);

  openCalendar(): void {
    this.flow.openFullScreen('/calendar');
  }

  openNotifications(): void {
    this.flow.openFullScreen('/notifications');
  }

  scheduleFirstReminder(): void {
    this.flow.openFullScreen('/calendar', { recordatorio: 'nuevo' });
  }
}
