import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  BmbButtonDirective,
  BmbHomeCardComponent,
  BmbIconComponent,
  BmbItemDefaultComponent,
  BmbSimpleTextComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
} from 'ui-angular';

@Component({
  selector: 'app-quick-view-estado-vacio-example',
  imports: [
    BmbButtonDirective,
    BmbHomeCardComponent,
    BmbIconComponent,
    BmbItemDefaultComponent,
    BmbSimpleTextComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bmb-home-card
      componentTitle="Actividades programadas"
      subtitle="Esta semana"
      icon="event_note"
      bgIconAppearance="blue-primary"
      [showRightButton]="false"
    >
      @if (activities().length) {
        <div bmbVerticalLayout gapSize="s">
          @for (activity of activities(); track activity) {
            <bmb-item-default
              bmbVerticalLayoutItem
              icon="event"
              [label]="activity"
            />
          }
        </div>
      } @else {
        <div bmbVerticalLayout alignItems="center" gapSize="m">
          <bmb-icon
            bmbVerticalLayoutItem
            [isFullWidth]="false"
            icon="event_available"
            [size]="32"
          />
          <bmb-simple-text
            bmbVerticalLayoutItem
            [isFullWidth]="false"
            text="No tienes actividades programadas."
            color="general-contrasts-60"
          />
          <button
            bmbVerticalLayoutItem
            [isFullWidth]="false"
            type="button"
            bmbButton
            appearance="primary"
            (click)="scheduleActivity()"
          >
            Agendar actividad
          </button>
        </div>
      }
    </bmb-home-card>
  `,
})
export class QuickViewEstadoVacioExample {
  readonly activities = signal<string[]>([]);

  scheduleActivity(): void {
    this.activities.set(['Asesoría de Cálculo · Jueves 12:00']);
  }
}
