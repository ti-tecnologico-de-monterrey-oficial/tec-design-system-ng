import { componentTestRoutes } from './routes/component-tests.routes';
import { Route } from '@angular/router';
import { TemplatesContainerBtn } from './pages/templates-container-btn/templates-container-btn';

export const appRoutes: Route[] = [
  {
<<<<<<< HEAD
    path: 'new/pdf-js',
    title: 'PDF.js demo',
    loadComponent: () =>
      import('./pages/new/pdf-js/pdf-js').then((m) => m.PdfJs),
=======
    path: 'reserva-salas',
    title: 'Reserva de salas',
    loadComponent: () =>
      import('./pages/room-reservation/room-reservation').then(
        (m) => m.RoomReservation,
      ),
>>>>>>> f52288869f023732037980d6cf604c590484858d
  },
  {
    path: 'directives/full-text',
    title: 'DS01-3901 | FullTextDirective',
    loadComponent: () =>
      import('./pages/directives/full-text-directive/full-text-directive').then(
        ({ FullTextDirective }) => FullTextDirective,
      ),
  },
  {
    path: 'issue/dropdown',
    title: 'DS01-3902 | BmbDropdown',
    loadComponent: () =>
      import('./pages/issue-dropdown-page/issue-dropdown-page').then(
        ({ IssueDropdownPage }) => IssueDropdownPage,
      ),
  },
  ...componentTestRoutes,
  {
    path: 'template-container-btn',
    component: TemplatesContainerBtn,
  },
  {
    path: 'pages/item-default',
    title: 'Item default',
    loadComponent: () =>
      import('./pages/item-default-page/item-default-page').then(
        (m) => m.ItemDefaultPage,
      ),
  },
  {
    path: 'pages/item-chevron',
    title: 'Item chevron',
    loadComponent: () =>
      import('./pages/item-chevron-page/item-chevron-page').then(
        (m) => m.ItemChevronPage,
      ),
  },
  {
    path: 'my-page',
    title: 'My Page',
    loadComponent: () =>
      import('./pages/my-page/my-page.component').then(
        (m) => m.MyPageComponent,
      ),
  },
  {
    path: 'home',
    title: 'Home',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'component-test',
    loadComponent: () =>
      import('./pages/component-test/component-test.component').then(
        (b) => b.AppComponent,
      ),
  },
  {
    path: 'card-button',
    title: 'Card Button Test',
    loadComponent: () =>
      import('./pages/templates/generic-card.component').then(
        (component) => component.GenericCard,
      ),
  },
  {
    path: 'template',
    redirectTo: 'templates',
    pathMatch: 'full',
  },
  {
    path: 'templates',
    title: 'Generic Card Templates',
    loadComponent: () =>
      import('./pages/templates/generic-card.component').then(
        (component) => component.GenericCard,
      ),
  },
  {
    path: 'form-validator',
    title: 'Form Validator Test',
    loadComponent: () =>
      import('./pages/form-validator-test/form-validator-test.component').then(
        (c) => c.FormValidatorTestComponent,
      ),
  },
  {
    path: 'input',
    title: 'Input Test',
    loadComponent: () =>
      import('./pages/input/input.component').then((d) => d.InputPageComponent),
  },
  {
    path: 'dropdown',
    title: 'Dropdown Test',
    loadComponent: () =>
      import('./pages/dropdown/dropdown.component').then(
        (e) => e.DropdownPageComponent,
      ),
  },
  {
    path: 'dropzone',
    title: 'Dropzone Test',
    loadComponent: () =>
      import('./pages/dropzone/dropzone.component').then(
        (f) => f.DropzonePageComponent,
      ),
  },
  {
    path: 'alerts',
    title: 'Alerts Test',
    loadComponent: () =>
      import('./pages/alerts/alerts.component').then(
        (g) => g.AlertsPageComponent,
      ),
  },
  {
    path: 'flex',
    title: 'Flex Test',
    loadComponent: () =>
      import('./pages/flex/flex.component').then((f) => f.FlexComponent),
  },
  {
    path: 'homeCardTransition',
    loadComponent: () =>
      import('./pages/homeCardTransition/homeCardTransition.component').then(
        (h) => h.HomeCardComponent,
      ),
  },
  {
    path: 'calendar',
    title: 'Calendar Test',
    loadComponent: () =>
      import('./pages/calendar/calendar.component').then(
        (i) => i.CalendarComponent,
      ),
  },
  {
    path: 'ia',
    title: 'Inteligencia Artificial',
    loadComponent: () =>
      import('./pages/ia/ia.component').then((i) => i.IaComponent),
  },
  {
    path: 'table-lite',
    title: 'Table Lite',
    loadComponent: () =>
      import('./pages/table-lite/table-lite.component').then(
        (j) => j.TableLiteComponent,
      ),
  },
  {
    path: 'table-lts',
    title: 'Table LTS',
    loadComponent: () =>
      import('./pages/table-lts/table-lts.component').then(
        (k) => k.TableLtsComponent,
      ),
  },
  // {
  //   path: 'table-html',
  //   title: 'Table HTML',
  //   loadComponent: () =>
  //     import('./pages/table-html/table-html.component').then(
  //       (l) => l.TableHtmlComponent,
  //     ),
  // },
  {
    path: 'table-main',
    title: 'Table TEST',
    loadComponent: () =>
      import('./pages/table-main/table-main.component').then(
        (ll) => ll.TableMainComponent,
      ),
  },
  {
    path: 'multi-dot-paginator',
    title: 'Multi Dot Paginator',
    loadComponent: () =>
      import('./pages/dot-paginator/dot-paginator.component').then(
        (m) => m.DotPaginatorComponent,
      ),
  },
  {
    path: 'step-progress-bar',
    pathMatch: 'full',
    redirectTo: 'pages/step-progress-bar',
  },
  {
    path: 'dashboard-indicators',
    title: 'Dashboard Indicators',
    loadComponent: () =>
      import(
        './pages/dashboard-indicators/dashboard-indicators.component'
      ).then((o) => o.DashboardIndicatorsComponent),
  },
  {
    path: 'identity',
    title: 'Identity',
    loadComponent: () =>
      import('./pages/identity/identity.component').then(
        (p) => p.IdentityComponent,
      ),
  },
  {
    path: 'colors',
    title: 'Colors',
    loadComponent: () =>
      import('./pages/colors/colors.component').then((q) => q.ColorsComponent),
  },
  {
    path: 'col-sys',
    title: 'Column sys',
    loadComponent: () =>
      import('./pages/layout-columns/layout-columns.component').then(
        (r) => r.LayoutColumnsComponent,
      ),
  },
  {
    path: 'modals',
    title: 'Modals',
    loadComponent: () =>
      import('./pages/modals-templates/modals-templates.component').then(
        (s) => s.ModalsTemplatesComponent,
      ),
  },
  {
    path: 'menu',
    title: 'Menu',
    loadComponent: () =>
      import('./pages/menu/menu.component').then((t) => t.MenuPageComponent),
  },
  {
    path: 'avatar',
    title: 'Avatar List',
    loadComponent: () =>
      import('./pages/avatars/avatars.component').then(
        (t) => t.AvatarsComponent,
      ),
  },
  { path: 'pages', pathMatch: 'full', redirectTo: 'pages/carousel' },
  {
    path: 'issues/imagenes-test',
    title: 'Imágenes | BmbImage',
    loadComponent: () =>
      import('./pages/imagenes-views/imagenes-views').then(
        ({ ImagenesViews }) => ImagenesViews,
      ),
  },
  {
    path: 'issue/padding',
    title: 'Padding playground | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/issue-padding-page/issue-padding-page').then(
        ({ IssuePaddingPage }) => IssuePaddingPage,
      ),
  },
  {
    path: 'pages/carousel',
    title: 'BmbCarousel | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/carousel-page/carousel-page').then(
        ({ CarouselPage }) => CarouselPage,
      ),
  },
  {
    path: 'pages/container',
    title: 'BmbContainer | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/container-page/container-page').then(
        ({ ContainerPage }) => ContainerPage,
      ),
  },
  {
    path: 'pages/divider',
    title: 'BmbDivider | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/divider-page/divider-page').then(
        ({ DividerPage }) => DividerPage,
      ),
  },
  {
    path: 'pages/mitec-logo-animation',
    title: 'BmbMitecLogoAnimation | Bamboo migration dashboard',
    loadComponent: () =>
      import(
        './pages/mitec-logo-animation-page/mitec-logo-animation-page'
      ).then(({ MitecLogoAnimationPage }) => MitecLogoAnimationPage),
  },
  {
    path: 'pages/notification-counter',
    title: 'BmbNotificationCounter | Bamboo migration dashboard',
    loadComponent: () =>
      import(
        './pages/notification-counter-page/notification-counter-page'
      ).then(({ NotificationCounterPage }) => NotificationCounterPage),
  },
  {
    path: 'pages/iframe',
    title: 'BmbIframe | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/iframe-page/iframe-page').then(
        ({ IframePage }) => IframePage,
      ),
  },
  {
    path: 'pages/grade-value',
    title: 'BmbGradeValue | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/grade-value-page/grade-value-page').then(
        ({ GradeValuePage }) => GradeValuePage,
      ),
  },
  {
    path: 'pages/card',
    title: 'Generic card | BmbCard | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/card-page/card-page').then(({ CardPage }) => CardPage),
  },
  {
    path: 'pages/overlay',
    title: 'BmbOverlay | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/overlay-page/overlay-page').then(
        ({ OverlayPage }) => OverlayPage,
      ),
  },
  {
    path: 'pages/modal',
    title: 'BmbModal | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/modal-page/modal-page').then(
        ({ ModalPage }) => ModalPage,
      ),
  },
  {
    path: 'pages/check-external-link-button',
    title: 'BmbCheckExternalLinkButton | Bamboo migration dashboard',
    loadComponent: () =>
      import(
        './pages/check-external-link-button-page/check-external-link-button-page'
      ).then(({ CheckExternalLinkButtonPage }) => CheckExternalLinkButtonPage),
  },
  {
    path: 'pages/logo',
    title: 'BmbLogo | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/logo-page/logo-page').then(({ LogoPage }) => LogoPage),
  },
  {
    path: 'pages/user-image',
    title: 'BmbUserImage | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/user-image-page/user-image-page').then(
        ({ UserImagePage }) => UserImagePage,
      ),
  },
  {
    path: 'pages/pull-wedge',
    title: 'BmbPullWedge | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/pull-wedge/pull-wedge').then(
        ({ PullWedgePage }) => PullWedgePage,
      ),
  },
  {
    path: 'pages/server-table',
    title: 'BmbServerTable | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/server-table/server-table').then(
        ({ ServerTablePage }) => ServerTablePage,
      ),
  },
  {
    path: 'pages/skeleton',
    title: 'BmbSkeleton | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/skeleton-page/skeleton-page').then(
        ({ SkeletonPage }) => SkeletonPage,
      ),
  },
  {
    path: 'pages/value-counter',
    title: 'BmbValueCounter | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/value-counter-page/value-counter-page').then(
        ({ ValueCounterPage }) => ValueCounterPage,
      ),
  },
  {
    path: 'pages/bookmark',
    title: 'BmbBookmark | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/bookmark-page/bookmark-page').then(
        ({ BookmarkPage }) => BookmarkPage,
      ),
  },
  {
    path: 'pages/breadcrumb',
    title: 'BmbBreadcrumb | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/breadcrumb-page/breadcrumb-page').then(
        ({ BreadcrumbPage }) => BreadcrumbPage,
      ),
  },
  {
    path: 'pages/icon-status',
    title: 'BmbIconStatus | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/icon-status-page/icon-status-page').then(
        ({ IconStatusPage }) => IconStatusPage,
      ),
  },
  {
    path: 'pages/paginator',
    title: 'BmbPaginator | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/paginator-page/paginator-page').then(
        ({ PaginatorPage }) => PaginatorPage,
      ),
  },
  {
    path: 'pages/hito-list',
    title: 'BmbHitoList | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/hito-list-page/hito-list-page').then(
        ({ HitoListPage }) => HitoListPage,
      ),
  },
  {
    path: 'pages/icon-item',
    title: 'BmbIconItem | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/icon-item-page/icon-item-page').then(
        ({ IconItemPage }) => IconItemPage,
      ),
  },
  {
    path: 'pages/dot-paginator',
    title: 'BmbDotPaginator | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/dot-paginator-page/dot-paginator-page').then(
        ({ DotPaginatorPage }) => DotPaginatorPage,
      ),
  },
  {
    path: 'pages/fab',
    title: 'BmbFab | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/fab-page/fab-page').then(({ FabPage }) => FabPage),
  },
  {
    path: 'pages/ai-chat-bubble',
    title: 'BmbAiChatBubble | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/ai-chat-bubble-page/ai-chat-bubble-page').then(
        ({ AiChatBubblePage }) => AiChatBubblePage,
      ),
  },
  {
    path: 'pages/dropzone',
    title: 'BmbDropzone | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/dropzone-page/dropzone-page').then(
        ({ DropzonePage }) => DropzonePage,
      ),
  },
  {
    path: 'pages/ai-chat-bar',
    title: 'BmbChatBar | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/chat-bar-page/chat-bar-page').then(
        ({ ChatBarPage }) => ChatBarPage,
      ),
  },
  {
    path: 'pages/bot-icon',
    title: 'BmbBotIcon | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/bot-icon-page/bot-icon-page').then(
        ({ BotIconPage }) => BotIconPage,
      ),
  },
  {
    path: 'pages/ai-chat-card-attachment',
    title: 'AIChatCardAttachment',
    loadComponent: () =>
      import('./pages/ai-chat-card-attachment/ai-chat-card-attachment').then(
        (page) => page.AIChatCardAttachment,
      ),
  },
  {
    path: 'pages/ai-chat-card',
    title: 'BmbAiChatCard | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/ai-chat-card-page/ai-chat-card-page').then(
        ({ AiChatCardPage }) => AiChatCardPage,
      ),
  },
  {
    path: 'pages/navigation-bar',
    title: 'BmbNavigationBar | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/navigation-bar-page/navigation-bar-page').then(
        ({ NavigationBarPage }) => NavigationBarPage,
      ),
  },
  {
    path: 'pages/box-icon',
    title: 'BmbBoxIcon | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/box-icon-page/box-icon-page').then(
        ({ BoxIconPage }) => BoxIconPage,
      ),
  },
  {
    path: 'pages/alert-center-detail',
    title: 'BmbAlertCenterDetail | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/alert-center-detail-page/alert-center-detail-page').then(
        ({ AlertCenterDetailPage }) => AlertCenterDetailPage,
      ),
  },
  {
    path: 'pages/interactive-item-text-button',
    title: 'BmbInteractiveItemTextButton | Bamboo migration dashboard',
    loadComponent: () =>
      import(
        './pages/interactive-item-text-button-page/interactive-item-text-button-page'
      ).then(
        ({ InteractiveItemTextButtonPage }) => InteractiveItemTextButtonPage,
      ),
  },
  {
    path: 'pages/button-icon',
    title: 'BmbButtonIcon | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/button-icon-page/button-icon-page').then(
        ({ ButtonIconPage }) => ButtonIconPage,
      ),
  },
  {
    path: 'pages/date-range',
    title: 'BmbDateRange | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/date-range-page/date-range-page').then(
        ({ DateRangePage }) => DateRangePage,
      ),
  },
  {
    path: 'pages/loader',
    title: 'BmbLoader | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/loader-page/loader-page').then(
        ({ LoaderPage }) => LoaderPage,
      ),
  },
  {
    path: 'pages/home-card',
    title: 'BmbHomeCard | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/home-card-page/home-card-page').then(
        ({ HomeCardPage }) => HomeCardPage,
      ),
  },
  {
    path: 'pages/focus-element',
    title: 'BmbFocusElement | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/focus-element-page/focus-element-page').then(
        ({ FocusElementPage }) => FocusElementPage,
      ),
  },
  {
    path: 'pages/frequent-apps-selector',
    title: 'BmbFrequentAppsSelector | Bamboo migration dashboard',
    loadComponent: () =>
      import(
        './pages/frequent-apps-selector-page/frequent-apps-selector-page'
      ).then(({ FrequentAppsSelectorPage }) => FrequentAppsSelectorPage),
  },
  {
    path: 'pages/media-card',
    title: 'BmbMediaCard | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/media-card-page/media-card-page').then(
        ({ MediaCardPage }) => MediaCardPage,
      ),
  },
  {
    path: 'pages/notification-card',
    title: 'BmbNotificationCard | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/notification-card-page/notification-card-page').then(
        ({ NotificationCardPage }) => NotificationCardPage,
      ),
  },
  {
    path: 'pages/simple-header',
    title: 'BmbSimpleHeader | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/simple-header-page/simple-header-page').then(
        ({ SimpleHeaderPage }) => SimpleHeaderPage,
      ),
  },
  {
    path: 'pages/step-progress-bar',
    title: 'BmbStepProgressBar | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/step-progress-bar/step-progress-bar-page').then(
        ({ StepProgressBarPage }) => StepProgressBarPage,
      ),
  },
  {
    path: 'pages/progress-circle',
    title: 'BmbProgressCircle | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/progress-circle-page/progress-circle-page').then(
        ({ ProgressCirclePage }) => ProgressCirclePage,
      ),
  },
  {
    path: 'pages/push-notification',
    title: 'BmbPushNotification | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/push-notification-page/push-notification-page').then(
        ({ PushNotificationPage }) => PushNotificationPage,
      ),
  },
  {
    path: 'page/drag-drop',
    title: 'Drag y Drop | Bamboo migration dashboard',
    loadComponent: () =>
      import('./components/drag-drop-page/drag-drop-page').then(
        ({ DragDropPage }) => DragDropPage,
      ),
  },
  {
    path: 'page/dropdown-menu',
    title: '# Dropdown menu | Bamboo migration dashboard',
    loadComponent: () =>
      import('./components/dropdown-menu-page/dropdown-menu-page').then(
        ({ DropdownMenuPage }) => DropdownMenuPage,
      ),
  },
  {
    path: 'pages/student-activity-card',
    title: 'BmbStudentActivityCard | Bamboo migration dashboard',
    loadComponent: () =>
      import(
        './pages/student-activity-card-page/student-activity-card-page'
      ).then(({ StudentActivityCardPage }) => StudentActivityCardPage),
  },
  {
    path: 'pages/timestamp-detail',
    title: 'BmbTimestreamDetail | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/timestamp-detail-page/timestamp-detail-page').then(
        ({ TimestampDetailPage }) => TimestampDetailPage,
      ),
  },
  {
    path: 'pages/toast',
    title: 'BmbToast | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/toast-page/toast-page').then(
        ({ ToastPage }) => ToastPage,
      ),
  },
  {
    path: 'pages/balance-overview',
    title: 'BmbBalanceOverview | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/balance-overview-page/balance-overview-page').then(
        ({ BalanceOverviewPage }) => BalanceOverviewPage,
      ),
  },
  {
    path: 'pages/input',
    title: 'BmbInput | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/input-page/input-page').then(
        ({ InputPage }) => InputPage,
      ),
  },
  {
    path: 'pages/text-link',
    title: 'BmbTextLink | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/text-link-page/text-link-page').then(
        ({ TextLinkPage }) => TextLinkPage,
      ),
  },
  {
    path: 'pages/switch',
    title: 'BmbSwitch | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/switch-page/switch-page').then(
        ({ SwitchPage }) => SwitchPage,
      ),
  },
  {
    path: 'pages/tooltip',
    title: 'BmbTooltip | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/tooltip-page/tooltip-page').then(
        ({ TooltipPage }) => TooltipPage,
      ),
  },
  {
    path: 'pages/search-input',
    title: 'BmbSearchInput | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/search-input-page/search-input-page').then(
        ({ SearchInputPage }) => SearchInputPage,
      ),
  },
  {
    path: 'issue/search-bar',
    title: 'Issue | BmbSearchInput debounce',
    loadComponent: () =>
      import('./pages/issue-search-bar-page/issue-search-bar-page').then(
        ({ IssueSearchBarPage }) => IssueSearchBarPage,
      ),
  },
  {
    path: 'pages/tabs',
    title: 'BmbTabs | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/tabs-page/tabs-page').then(({ TabsPage }) => TabsPage),
  },
  {
    path: 'pages/swipe',
    title: 'Swipe',
    loadComponent: () =>
      import('./pages/swipe-page/swipe-page').then(
        ({ SwipePage }) => SwipePage,
      ),
  },
  {
    path: 'pages/list-items',
    title: 'BmbListItems | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/list-items-page/list-items-page').then(
        ({ ListItemsPage }) => ListItemsPage,
      ),
  },
  {
    path: 'pages/input-tags',
    title: 'BmbInputTags | Bamboo migration dashboard',
    loadComponent: () =>
      import('./pages/input-tags-page/input-tags-page').then(
        ({ InputTagsPage }) => InputTagsPage,
      ),
  },
  { path: '**', redirectTo: 'home' },
];
