import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  BmbBadgeComponent,
  BmbButtonDirective,
  BmbHomeCardComponent,
  BmbLayoutDirective,
  BmbSimpleTextComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type ILayoutFlowResponsive,
} from 'ui-angular';

@Component({
  selector: 'app-ctas-jerarquia-example',
  imports: [
    BmbBadgeComponent,
    BmbButtonDirective,
    BmbHomeCardComponent,
    BmbLayoutDirective,
    BmbSimpleTextComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bmb-home-card
      componentTitle="Plan Premium"
      subtitle="Membresía anual"
      icon="workspace_premium"
      bgIconAppearance="blue-primary"
      [showRightButton]="false"
    >
      <div bmbVerticalLayout gapSize="m">
        <div bmbVerticalLayoutItem>
          <bmb-badge appearance="success" text="30 días gratis" />
        </div>
        <bmb-simple-text
          bmbVerticalLayoutItem
          text="Acceso ilimitado a cursos, certificados y asesorías en línea."
        />
        <bmb-simple-text
          bmbVerticalLayoutItem
          text="$1,999 MXN al año"
          weight="bold"
          [size]="5"
        />
        @if (message(); as text) {
          <bmb-simple-text
            bmbVerticalLayoutItem
            [text]="text"
            color="general-contrasts-60"
          />
        }
        <div bmbVerticalLayoutItem>
          <div bmbLayout margin="none" gapSize="m" [flow]="primaryOnRight">
            <button
              type="button"
              bmbButton
              appearance="primary"
              [isMobile]="true"
              (click)="message.set('Agregaste el Plan Premium a tu carrito.')"
            >
              Comprar ahora
            </button>
            <button
              type="button"
              bmbButton
              appearance="secondary-outlined"
              [isMobile]="true"
              (click)="message.set('Incluye 40 cursos y 12 asesorías al año.')"
            >
              Ver detalles
            </button>
          </div>
        </div>
      </div>
    </bmb-home-card>
  `,
})
export class CtasJerarquiaExample {
  readonly primaryOnRight: ILayoutFlowResponsive = {
    m: 'row',
    l: 'reverse',
    xl: 'reverse',
  };

  readonly message = signal<string | null>(null);
}
