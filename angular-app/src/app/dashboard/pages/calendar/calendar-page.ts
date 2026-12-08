import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  type AfterViewInit,
  type TemplateRef,
  viewChild,
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BmbCalendarComponent,
  BmbHomeCardComponent,
  BmbInputComponent,
  BmbNativeModalService,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbActionHeader,
} from 'ui-angular';
import { DashboardFlow } from '../../dashboard-flow';
import { DashboardStore } from '../../dashboard-store';

const REMINDER_MODAL_ID = 'dashboard-reminder-modal';

@Component({
  selector: 'app-calendar-page',
  imports: [
    BmbCalendarComponent,
    BmbHomeCardComponent,
    BmbInputComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './calendar-page.html',
  host: {
    class:
      'bmb_template-single-home-card-fill bmb_template-single-home-card-centered',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarPage implements AfterViewInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly modalService = inject(BmbNativeModalService);
  private readonly store = inject(DashboardStore);
  readonly flow = inject(DashboardFlow);

  private readonly reminderForm =
    viewChild.required<TemplateRef<unknown>>('reminderForm');

  readonly filters = signal<Record<string, boolean>>({});
  readonly reminderControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });
  readonly headerActions: IBmbActionHeader[] = [
    {
      icon: 'add',
      tooltipText: 'Nuevo recordatorio',
      action: () => this.openReminderModal(),
    },
  ];

  ngAfterViewInit(): void {
    if (this.route.snapshot.queryParamMap.get('recordatorio') !== 'nuevo') {
      return;
    }
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      replaceUrl: true,
    });
    this.openReminderModal();
  }

  openReminderModal(): void {
    this.reminderControl.reset();
    this.modalService.openModal({
      modalId: REMINDER_MODAL_ID,
      title: 'Nuevo recordatorio',
      content: this.reminderForm(),
      size: 'small',
      actions: [
        {
          buttonName: 'schedule',
          label: 'Agendar recordatorio',
          appearance: 'primary',
          action: () => this.scheduleReminder(),
        },
        {
          buttonName: 'cancel',
          label: 'Cancelar',
          appearance: 'secondary-outlined',
          action: () => this.modalService.closeModal(REMINDER_MODAL_ID),
        },
      ],
    });
  }

  private scheduleReminder(): void {
    const title = this.reminderControl.value.trim();
    if (!title) {
      this.reminderControl.markAsTouched();
      return;
    }
    this.store.scheduleReminder(title);
    this.modalService.closeModal(REMINDER_MODAL_ID);
  }
}
