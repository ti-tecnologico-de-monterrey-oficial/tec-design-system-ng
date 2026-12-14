import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  type TemplateRef,
} from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {
  BmbAIChatCardComponent,
  BmbAiChatBubbleComponent,
  BmbAlertCenterService,
  BmbCalendarService,
  BmbChatBarComponent,
  BmbSidebarComponent,
  BmbThemeComponent,
  BmbTopBarComponent,
  type BmbChatMessage,
  type IBmbActionHeader,
  type IBmbHomeCardChatMode,
  type IBotType,
} from 'ui-angular';
import { DASHBOARD_NOTIFICATIONS_URL, DashboardFlow } from './dashboard-flow';
import { dashboardNavigation } from './dashboard-navigation';
import { DashboardStore } from './dashboard-store';

@Component({
  selector: 'app-dashboard-shell',
  imports: [
    RouterOutlet,
    BmbThemeComponent,
    BmbTopBarComponent,
    BmbSidebarComponent,
    BmbAIChatCardComponent,
    BmbAiChatBubbleComponent,
    BmbChatBarComponent,
  ],
  providers: [
    BmbAlertCenterService,
    BmbCalendarService,
    DashboardStore,
    DashboardFlow,
  ],
  templateUrl: './dashboard-shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardShell {
  private readonly router = inject(Router);
  readonly store = inject(DashboardStore);

  readonly navigation = dashboardNavigation;
  readonly userInformation = {
    name: 'Santiago Hernández',
    image: 'https://picsum.photos/id/64/200/300',
    role: 'Arquitecto de Software',
  };

  readonly chatMode = signal<IBmbHomeCardChatMode>('compact');
  readonly currentBot = signal<IBotType>({
    name: 'TecBot',
    icon: 'bot_tecStandar',
  });
  readonly headerActions: IBmbActionHeader[] = [
    { icon: 'chat_add_on', tooltipText: 'New chat' },
  ];
  readonly messages: BmbChatMessage<TemplateRef<unknown>>[] = [
    {
      id: 'welcome',
      type: 'text',
      timestamp: new Date(),
      isUser: false,
      content: {
        text: 'Hi Santiago! You have pending notifications and events today. How can I help?',
      },
    },
  ];

  handleAlertButtonClick(): void {
    void this.router.navigateByUrl(DASHBOARD_NOTIFICATIONS_URL);
  }
}
