import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DateTime } from 'luxon';
import {
  BmbAlertCenterComponent,
  BmbAlertCenterService,
  BmbHomeCardComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type IBmbActionHeader,
  type IBmbAlertCenterFooterEvent,
  type IBmbAlertCenterTabConfig,
  type IBmbAlertEmptyState,
  type IBmbDataAlert,
} from 'ui-angular';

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

function createAlerts(now: DateTime): IBmbDataAlert[] {
  const daysAgo = (days: number) =>
    now.minus({ days }).toFormat('dd/MM/yyyy');

  return [
    {
      id: 'aviso-inscripcion',
      title: 'Tu inscripción fue confirmada',
      description: [
        {
          type: 'paragraph',
          text: 'Ya puedes consultar tu horario del próximo periodo.',
        },
      ],
      date: daysAgo(0),
      time: '09:15',
      type: 'inscripcion',
      tags: [{ text: 'Inscripción', color: 'success' }],
      isRead: false,
      isFavorite: true,
      isArchived: false,
    },
    {
      id: 'aviso-pago',
      title: 'Recordatorio de pago de colegiatura',
      description: [
        {
          type: 'paragraph',
          text: 'La fecha límite de pago es el viernes.',
        },
      ],
      date: daysAgo(0),
      time: '08:00',
      type: 'pago',
      tags: [{ text: 'Pagos', color: 'warning' }],
      isRead: false,
      isFavorite: false,
      isArchived: false,
    },
    {
      id: 'aviso-biblioteca',
      title: 'Préstamo de biblioteca por vencer',
      description: [
        {
          type: 'paragraph',
          text: 'Devuelve o renueva tu préstamo antes de mañana.',
        },
      ],
      date: daysAgo(3),
      time: '17:40',
      type: 'biblioteca',
      isRead: false,
      isFavorite: false,
      isArchived: false,
    },
    {
      id: 'aviso-evento',
      title: 'Nuevo evento de Semana i',
      description: [
        {
          type: 'paragraph',
          text: 'Consulta los talleres disponibles para tu carrera.',
        },
      ],
      date: daysAgo(10),
      time: '12:00',
      type: 'evento',
      isRead: true,
      isFavorite: false,
      isArchived: false,
    },
  ];
}

@Component({
  selector: 'app-centro-notificaciones-example',
  imports: [
    BmbAlertCenterComponent,
    BmbHomeCardComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  providers: [BmbAlertCenterService],
  host: { class: 'bmb_template-single-home-card-fill' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div bmbVerticalLayout layoutHeight="100%">
      <bmb-home-card
        bmbVerticalLayoutItem
        [rowGrow]="1"
        componentTitle="Notificaciones"
        subtitle="Centro de notificaciones"
        icon="notifications"
        bgIconAppearance="red-primary"
        [actionHeaders]="headerActions"
        [showRightButton]="false"
        contentPadding="s"
      >
        <div bmbVerticalLayout layoutHeight="100%">
          <bmb-alert-center
            bmbVerticalLayoutItem
            [rowGrow]="1"
            [tabsName]="tabs"
            [emptyStateData]="emptyState"
            [enableSwipe]="true"
            (showAlertDetail)="markAsRead($event)"
            (navigationBarEvents)="applyFooterEvent($event)"
          />
        </div>
      </bmb-home-card>
    </div>
  `,
})
export class CentroNotificacionesExample {
  private readonly alertCenter = inject(BmbAlertCenterService);

  readonly headerActions: IBmbActionHeader[] = [
    {
      icon: 'done_all',
      tooltipText: 'Marcar todas como leídas',
      action: () => this.markAllAsRead(),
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

  constructor() {
    this.alertCenter.setAlerts(createAlerts(DateTime.now()));
  }

  markAsRead(alert: IBmbDataAlert): void {
    this.alertCenter.updateAlerts([{ ...alert, isRead: true }]);
  }

  markAllAsRead(): void {
    this.alertCenter.setAlerts(
      this.alertCenter
        .getAlerts()
        .map((alert) => ({ ...alert, isRead: true })),
    );
  }

  applyFooterEvent({ event, alerts }: IBmbAlertCenterFooterEvent): void {
    if (event === 'tags') return;
    const [flag, value] = FOOTER_EVENT_CHANGES[event];
    this.alertCenter.updateAlerts(
      alerts.map((alert) => ({ ...alert, [flag]: value })),
    );
  }
}
