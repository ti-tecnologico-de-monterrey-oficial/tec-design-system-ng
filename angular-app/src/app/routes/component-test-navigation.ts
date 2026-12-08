interface ComponentItem {
  label: string;
  url: string;
  icon: string;
}
interface ComponentCategory {
  label: string;
  items: ComponentItem[];
}

interface ComponentGroupTest {
  label: string;
  items: ComponentCategory[] | ComponentItem[];
}

export const navigationTest: ComponentGroupTest[] = [
  {
    // COMPONENTS
    label: 'COMPONENTS',
    // Buttons
    items: [
      {
        label: 'Buttons',
        items: [
          {
            label: 'Action icon',
            url: '/sandbox/pages/buttons/action-icon',
            icon: 'widgets',
          },
          {
            label: 'Bookmark',
            url: '/sandbox/pages/bookmark',
            icon: 'bookmark',
          },
          {
            label: 'Button icon',
            url: '/sandbox/pages/button-icon',
            icon: 'widgets',
          },
          {
            label: 'Card button',
            url: '/sandbox/pages/buttons/card-button',
            icon: 'widgets',
          },
          {
            label: 'Container button (Default)',
            url: '/sandbox/pages/buttons/container-button-default',
            icon: 'widgets',
          },
          {
            label: 'Interactive icon',
            url: '/sandbox/pages/buttons/interactive-icon',
            icon: 'widgets',
          },
          {
            label: 'Fab',
            url: '/sandbox/pages/fab',
            icon: 'mode_standby',
          },
          {
            label: 'Text link',
            url: '/sandbox/pages/text-link',
            icon: 'arrow_forward',
          },
        ],
      },
      //Containers
      {
        label: 'Containers',
        items: [
          {
            label: 'Home section',
            url: '/sandbox/pages/containers/home-section',
            icon: 'widgets',
          },
          {
            label: 'Alert center detail',
            url: '/sandbox/pages/alert-center-detail',
            icon: 'widgets',
          },
          {
            label: 'Advertisement card',
            url: '/sandbox/pages/containers/advertisement-card',
            icon: 'widgets',
          },
          {
            label: 'AI Chat bubble',
            url: '/sandbox/pages/containers/ai-chat-bubble',
            icon: 'widgets',
          },
          {
            label: 'AI Chat card',
            url: '/sandbox/pages/containers/ai-chat-card',
            icon: 'widgets',
          },
          {
            label: 'AIChatCardAttachment',
            url: '/sandbox/pages/ai-chat-card-attachment',
            icon: 'attach_file',
          },
          {
            label: 'Divider',
            url: '/sandbox/pages/divider',
            icon: 'horizontal_rule',
          },
          {
            label: 'Evaluation rubric',
            url: '/sandbox/pages/containers/evaluation-rubric',
            icon: 'widgets',
          },
          {
            label: 'Filter card',
            url: '/sandbox/pages/containers/filter-card',
            icon: 'widgets',
          },
          {
            label: 'Generic card',
            url: '/sandbox/pages/card',
            icon: 'badge',
          },
          {
            label: 'Header mobile',
            url: '/sandbox/pages/containers/header-mobile',
            icon: 'widgets',
          },
          {
            label: 'Hito card',
            url: '/sandbox/pages/containers/hito-card',
            icon: 'widgets',
          },
          {
            label: 'Home card',
            url: '/sandbox/pages/home-card',
            icon: 'dashboard',
          },
          {
            label: 'Media card',
            url: '/sandbox/pages/media-card',
            icon: 'image',
          },
          {
            label: 'Modal',
            url: '/sandbox/pages/containers/modal',
            icon: 'widgets',
          },
          {
            label: 'Notification card',
            url: '/sandbox/pages/notification-card',
            icon: 'notifications',
          },
          {
            label: 'Profile card',
            url: '/sandbox/pages/containers/profile-card',
            icon: 'widgets',
          },
          {
            label: 'Search card',
            url: '/sandbox/pages/containers/search-card',
            icon: 'widgets',
          },
          {
            label: 'Student activity card',
            url: '/sandbox/pages/student-activity-card',
            icon: 'school',
          },
          {
            label: 'Table lite',
            url: '/sandbox/pages/containers/table-lite',
            icon: 'widgets',
          },
          {
            label: 'Tables',
            url: '/sandbox/pages/containers/tables',
            icon: 'widgets',
          },
          {
            label: 'ToTP prompt',
            url: '/sandbox/pages/containers/totp-prompt',
            icon: 'widgets',
          },
        ],
      },
      {
        label: 'Inputs',
        items: [
          {
            label: 'Date picker range',
            url: '/sandbox/pages/inputs/date-picker-range',
            icon: 'widgets',
          },
          {
            label: 'Phone number',
            url: '/sandbox/pages/inputs/phone-number',
            icon: 'widgets',
          },
          {
            label: 'Text input with tags',
            url: '/sandbox/pages/inputs/text-input-with-tags',
            icon: 'widgets',
          },
          {
            label: 'Date picker',
            url: '/sandbox/pages/inputs/date-picker',
            icon: 'widgets',
          },
          {
            label: 'Dropdown',
            url: '/sandbox/pages/inputs/dropdown',
            icon: 'widgets',
          },
          {
            label: 'Dropzone',
            url: '/sandbox/pages/inputs/dropzone',
            icon: 'widgets',
          },
          {
            label: 'AI Chat bar',
            url: '/sandbox/pages/inputs/ai-chat-bar',
            icon: 'widgets',
          },
          {
            label: 'Text editor',
            url: '/sandbox/pages/inputs/text-editor',
            icon: 'widgets',
          },
          {
            label: 'Form validator',
            url: '/sandbox/pages/inputs/form-validator',
            icon: 'widgets',
          },
          {
            label: 'Input',
            url: '/sandbox/pages/input',
            icon: 'edit_note',
          },
          {
            label: 'Switch',
            url: '/sandbox/pages/switch',
            icon: 'toggle_on',
          },
          {
            label: 'Search input',
            url: '/sandbox/pages/search-input',
            icon: 'search',
          },
        ],
      },
      // Menus
      {
        label: 'Menus',
        items: [
          {
            label: '# Dropdown menu',
            url: '/sandbox/page/dropdown-menu',
            icon: 'more_vert',
          },
          {
            label: 'Bottom navigation bar',
            url: '/sandbox/pages/menus/bottom-navigation-bar',
            icon: 'widgets',
          },
          {
            label: 'Action menu',
            url: '/sandbox/pages/menus/action-menu',
            icon: 'widgets',
          },
          {
            label: 'Chevron title selector',
            url: '/sandbox/pages/menus/chevron-title-selector',
            icon: 'widgets',
          },
          {
            label: 'FAB Overlay drawer',
            url: '/sandbox/pages/menus/fab-overlay-drawer',
            icon: 'widgets',
          },
          {
            label: 'Inner header',
            url: '/sandbox/pages/menus/inner-header',
            icon: 'widgets',
          },
          {
            label: 'Top bar',
            url: '/sandbox/pages/menus/top-bar',
            icon: 'widgets',
          },
        ],
      },
      {
        label: 'Status indicators',
        items: [
          {
            label: 'Status icon',
            url: '/sandbox/pages/icon-status',
            icon: 'widgets',
          },
          {
            label: 'Paginator',
            url: '/sandbox/pages/status-indicators/paginator',
            icon: 'widgets',
          },
          {
            label: 'Multi dot paginator',
            url: '/sandbox/pages/status-indicators/multi-dot-paginator',
            icon: 'widgets',
          },
          {
            label: 'Progress bar',
            url: '/sandbox/pages/status-indicators/progress-bar',
            icon: 'widgets',
          },
          {
            label: 'Focus element',
            url: '/sandbox/pages/focus-element',
            icon: 'center_focus_strong',
          },
          {
            label: 'Loading screen',
            url: '/sandbox/pages/loader',
            icon: 'hourglass_empty',
          },
          {
            label: 'Progress circle',
            url: '/sandbox/pages/progress-circle',
            icon: 'donut_large',
          },
          {
            label: 'Toast',
            url: '/sandbox/pages/toast',
            icon: 'info',
          },
          {
            label: 'Balance overview',
            url: '/sandbox/pages/balance-overview',
            icon: 'account_balance_wallet',
          },
        ],
      },
      {
        label: 'Visual labels',
        items: [
          {
            label: 'Academic progress',
            url: '/sandbox/pages/visual-labels/academic-progress',
            icon: 'widgets',
          },
          {
            label: 'Step progress bar',
            url: '/sandbox/pages/step-progress-bar',
            icon: 'steppers',
          },
          {
            label: 'Tooltip',
            url: '/sandbox/pages/tooltip',
            icon: 'help',
          },
          {
            label: 'Tabs',
            url: '/sandbox/pages/tabs',
            icon: 'tab',
          },
        ],
      },
    ],
  },
  {
    label: 'Dev tools',
    items: [
      {
        label: 'Box icon',
        url: '/sandbox/pages/box-icon',
        icon: 'widgets',
      },
      {
        label: 'Portal',
        url: '/sandbox/pages/dev-tools/portal',
        icon: 'widgets',
      },
    ],
  },
  {
    label: 'Internals',
    items: [
      {
        label: 'Header mitec',
        url: '/sandbox/pages/internals/header-mitec',
        icon: 'widgets',
      },
      {
        label: 'Login content',
        url: '/sandbox/pages/internals/login-content',
        icon: 'widgets',
      },
      {
        label: 'Web templates',
        url: '/sandbox/pages/internals/web-templates',
        icon: 'widgets',
      },
      {
        label: 'Title content template',
        url: '/sandbox/pages/internals/title-content-template',
        icon: 'widgets',
      },
      {
        label: 'Timestream',
        url: '/sandbox/pages/internals/timestream',
        icon: 'widgets',
      },
    ],
  },
  {
    label: 'Organisms',
    items: [
      {
        label: 'Access to external link',
        url: '/sandbox/pages/organisms/access-to-external-link',
        icon: 'widgets',
      },
      {
        label: 'Timestream card (full)',
        url: '/sandbox/pages/organisms/timestream-card-full',
        icon: 'widgets',
      },
      {
        label: 'Login onboarding mobile',
        url: '/sandbox/pages/organisms/login-onboarding-mobile',
        icon: 'widgets',
      },
      {
        label: 'Account statement',
        url: '/sandbox/pages/organisms/account-statement',
        icon: 'widgets',
      },
      {
        label: 'Notification center',
        url: '/sandbox/pages/organisms/notification-center',
        icon: 'widgets',
      },
      {
        label: 'Grades',
        url: '/sandbox/pages/organisms/grades',
        icon: 'widgets',
      },
      {
        label: 'Calendar standard',
        url: '/sandbox/pages/organisms/calendar-standard',
        icon: 'widgets',
      },
    ],
  },

  {
    label: 'Components',
    items: [
      {
        label: 'Sidebar',
        url: '/sandbox/pages/components/sidebar',
        icon: 'widgets',
      },
    ],
  },
  {
    label: 'Deprecated',
    items: [
      {
        label: 'Home card chat',
        url: '/sandbox/pages/deprecated/home-card-chat',
        icon: 'widgets',
      },
    ],
  },
  {
    label: 'Templates',
    items: [
      {
        label: 'Mobile',
        url: '/sandbox/pages/templates/mobile',
        icon: 'widgets',
      },
    ],
  },
  {
    label: 'Images',
    items: [
      {
        label: 'Image',
        url: '/pages/image',
        icon: 'image',
      },
    ],
  },
];

/**Possible INTERNALS */
/*
  {
    label: 'Mitec app',
    items: [
      {
        label: 'Digital ID',
        url: '/sandbox/pages/mitec-app/digital-id',
        icon: 'widgets',
      },
    ],
  },
  {
    label: 'Mitec card',
    items: [
      {
        label: 'Notice card',
        url: '/sandbox/pages/mitec-card/notice-card',
        icon: 'widgets',
      },
    ],
  },
*/
/*

          {
            label: 'Generic card templates',
            url: '/sandbox/card-button',
            icon: 'smart_button',
          },


          {
            label: 'Home section (*old)',
            url: '/sandbox/pages/containers/home-section',
            icon: 'widgets',
          },

          {
            label: 'Header section',
            url: '/sandbox/pages/containers/header-section',
            icon: 'widgets',
          },

          {
            label: 'Item default',
            url: '/sandbox/pages/item-default',
            icon: 'person',
          },
          {
            label: 'Item chevron',
            url: '/sandbox/pages/item-chevron',
            icon: 'chevron_right',
          },

          {
            label: 'Simple header',
            url: '/sandbox/pages/simple-header',
            icon: 'title',
          },

          {
            label: 'Push notification',
            url: '/sandbox/pages/push-notification',
            icon: 'notification_important',
          },
          {
            label: 'Drag y Drop',
            url: '/sandbox/page/drag-drop',
            icon: 'swap_vert',
          },
          {
            label: 'Timestamp detail',
            url: '/sandbox/pages/timestamp-detail',
            icon: 'timeline',
          },
          {
            label: 'List items',
            url: '/sandbox/pages/list-items',
            icon: 'list',
          },
*/
