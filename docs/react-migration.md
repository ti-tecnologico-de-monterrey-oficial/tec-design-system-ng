# Angular to React migration inventory

Working tree with BmbIcon based on commit 22e29a756. 135 Angular component families cover 203 component files. 9 families have a public React implementation. 126 remain open, including Badge. Button is counted separately.

## Public React implementations

Angular source | Implementation
--- | ---
[bmb-divider](../ui-angular/src/lib/components/bmb-divider/) | [React](../ui-react/src/lib/component/bmb-divider/)
[bmb-grade-value](../ui-angular/src/lib/components/bmb-grade-value/) | [React](../ui-react/src/lib/component/bmb-grade-value/)
[bmb-icon](../ui-angular/src/lib/components/bmb-icon/) | [React](../ui-react/src/lib/component/bmb-icon/)
[bmb-legend](../ui-angular/src/lib/components/bmb-legend/) | [React](../ui-react/src/lib/component/bmb-legend/)
[bmb-notification-counter](../ui-angular/src/lib/components/bmb-notification-counter/) | [React](../ui-react/src/lib/component/bmb-notification-counter/)
[bmb-simple-text](../ui-angular/src/lib/components/bmb-simple-text/) | [React](../ui-react/src/lib/component/bmb-simple-text/)
[bmb-skeleton](../ui-angular/src/lib/components/bmb-skeleton/) | [React](../ui-react/src/lib/component/bmb-skeleton/)
[bmb-title](../ui-angular/src/lib/components/bmb-title/) | [React](../ui-react/src/lib/component/bmb-title/)
[bmb-value-counter](../ui-angular/src/lib/components/bmb-value-counter/) | [React](../ui-react/src/lib/component/bmb-value-counter/)
[bmb-button (directive)](../ui-angular/src/lib/directives/bmb-button/) | [React](../ui-react/src/lib/component/bmb-button/)

## Migration notes

- [Title](../ui-angular/src/lib/components/bmb-title/bmb-title.component.ts) maps required and optional Angular inputs to [typed React props](../ui-react/src/lib/component/bmb-title/index.tsx). Both versions call the shared class helper and retain the same size and weight defaults.
- [Button](../ui-react/src/lib/component/bmb-button/index.tsx) adapts a directive to a component with native button attributes and hooks. Check keyboard behavior, event callbacks and controlled state when porting interactive controls.
- Keep reusable logic and types in [shared](../shared/), sync the library copies, and reuse SCSS classes. Add a story and spec beside index.tsx. Export the component and props from the [public entry point](../ui-react/src/index.ts).
- Finish [React](../ui-react/src/lib/component/bmb-badge/) Badge first. Its implementation, spec and story exist. Export BmbBadge and BmbBadgeProps and verify a package-level import.

## Suggested first steps

After Badge, prioritize Container and Check External Link Button. Icon is now exported. React and Angular share the nine custom SVGs, size helper, types and SCSS. React uses children for SVG templates and onImageNotFoundError for image failures. Serve Material files at /assets/icons/material-rounded/.

The scan found 27 families with zero missing component dependencies and no cycles among open families. Recheck prerequisites after each batch. Rows with the same count can depend on one another. The Nx ui-react:test target passed for this snapshot. Public availability does not certify visual or behavioral parity.

## Open work by dependency count

Each row groups nested components under their family. Utilities and libraries get their own rows. The progress-circle link preserves the source folder spelling. Counts use distinct cross-family component class references in Angular implementation code and component tags in templates. Stories, tests, type-only references and internal children are excluded.

Sorted by missing dependencies, then total dependencies, then most pending consumers. Available dependencies already have public React exports. The last column flags named directives and services for review. Framework APIs, third-party packages and indirect dependencies are outside the counts. Zero means no missing component prerequisite detected. It does not establish effort or functional parity.

Rank | Angular family | Missing | Missing components | Available | Open consumers | Directive or service references
---: | --- | ---: | --- | --- | ---: | ---
1 | [bmb-container](../ui-angular/src/lib/components/bmb-container/) | 0 | - | - | 14 | -
2 | [bmb-check-external-link-button](../ui-angular/src/lib/components/bmb-check-external-link-button/) | 0 | - | - | 11 | -
3 | [bmb-badge](../ui-angular/src/lib/components/bmb-badge/) | 0 | - | - | 9 | -
4 | [bmb-card](../ui-angular/src/lib/components/bmb-card/) | 0 | - | - | 9 | -
5 | [bmb-bot-icon](../ui-angular/src/lib/components/bmb-bot-icon/) | 0 | - | - | 7 | -
6 | [bmb-three-cols](../ui-angular/src/lib/components/bmb-three-cols/) | 0 | - | - | 7 | BmbLayoutDirective, BmbLayoutItemDirective
7 | [bmb-carousel](../ui-angular/src/lib/components/bmb-carousel/) | 0 | - | - | 2 | -
8 | [bmb-mitec-logo-animation](../ui-angular/src/lib/components/bmb-mitec-logo-animation/) | 0 | - | - | 2 | -
9 | [bmb-overlay](../ui-angular/src/lib/components/bmb-overlay/) | 0 | - | - | 2 | -
10 | [bmb-hito-list](../ui-angular/src/lib/components/bmb-hito-list/) | 0 | - | - | 1 | -
11 | [bmb-pull-wedge](../ui-angular/src/lib/components/bmb-pull-wedge/) | 0 | - | - | 1 | -
12 | [bmb-generic-card-button](../ui-angular/src/lib/components/bmb-generic-card-button/) | 0 | - | - | 0 | -
13 | [bmb-iframe](../ui-angular/src/lib/components/bmb-iframe/) | 0 | - | - | 0 | -
14 | [bmb-server-table](../ui-angular/src/lib/components/bmb-server-table/) | 0 | - | - | 0 | -
15 | [bmb-tooltip](../ui-angular/src/lib/components/bmb-tooltip/) | 0 | - | bmb-icon | 5 | BmbTranslationsService
16 | [bmb-box-icon](../ui-angular/src/lib/components/bmb-box-icon/) | 0 | - | bmb-icon | 4 | -
17 | [bmb-loader](../ui-angular/src/lib/components/bmb-loader/) | 0 | - | bmb-icon | 4 | BmbButtonDirective
18 | [bmb-focus-element](../ui-angular/src/lib/components/bmb-focus-element/) | 0 | - | bmb-icon | 3 | -
19 | [bmb-toast](../ui-angular/src/lib/components/bmb-toast/) | 0 | - | bmb-icon | 3 | -
20 | [bmb-breadcrumb](../ui-angular/src/lib/components/bmb-breadcrumb/) | 0 | - | bmb-icon | 2 | BmbFullTextDirective
21 | [bmb-fab](../ui-angular/src/lib/components/bmb-fab/) | 0 | - | bmb-icon | 2 | -
22 | [bmb-paginator](../ui-angular/src/lib/components/bmb-paginator/) | 0 | - | bmb-icon | 1 | -
23 | [bmb-progress-circle](../ui-angular/src/lib/components/bmb-progress-cirlce/) | 0 | - | bmb-icon | 1 | -
24 | [bmb-accordion](../ui-angular/src/lib/components/bmb-accordion/) | 0 | - | bmb-icon | 0 | BmbLayoutDirective, BmbLayoutItemDirective
25 | [bmb-icon-status](../ui-angular/src/lib/components/bmb-icon-status/) | 0 | - | bmb-icon | 0 | -
26 | [bmb-select](../ui-angular/src/lib/components/bmb-select/) | 0 | - | bmb-icon | 0 | -
27 | [bmb-stat-counter](../ui-angular/src/lib/components/bmb-stat-counter/) | 0 | - | bmb-icon | 0 | -
28 | [bmb-user-image](../ui-angular/src/lib/components/bmb-user-image/) | 1 | bmb-check-external-link-button | - | 11 | -
29 | [bmb-checkbox](../ui-angular/src/lib/components/bmb-checkbox/) | 1 | bmb-input | - | 10 | -
30 | [bmb-radial](../ui-angular/src/lib/components/bmb-radial/) | 1 | bmb-input | - | 6 | -
31 | [bmb-navigation-bar](../ui-angular/src/lib/components/bmb-navigation-bar/) | 1 | bmb-action-icon | - | 4 | BmbLayoutDirective, BmbLayoutItemDirective
32 | [bmb-switch](../ui-angular/src/lib/components/bmb-switch/) | 1 | bmb-input | - | 4 | -
33 | [bmb-button-icon](../ui-angular/src/lib/components/bmb-button-icon/) | 1 | bmb-action-icon | - | 3 | -
34 | [bmb-date-range](../ui-angular/src/lib/components/bmb-date-range/) | 1 | bmb-datepicker | - | 3 | -
35 | [bmb-tags](../ui-angular/src/lib/components/bmb-tags/) | 1 | bmb-action-icon | - | 3 | -
36 | [bmb-alert-center-detail](../ui-angular/src/lib/components/utils/bmb-alert-center-detail/) | 1 | bmb-image | - | 2 | BmbButtonDirective
37 | [bmb-bookmark](../ui-angular/src/lib/components/bmb-bookmark/) | 1 | bmb-action-icon | - | 2 | -
38 | [bmb-dot-paginator](../ui-angular/src/lib/components/bmb-dot-paginator/) | 1 | bmb-action-icon | - | 2 | -
39 | [bmb-file-attachment-picker](../ui-angular/src/lib/components/bmb-file-attachment-picker/) | 1 | bmb-action-container | - | 2 | BmbLayoutItemDirective
40 | [bmb-icon-item](../ui-angular/src/lib/components/bmb-icon-item/) | 1 | bmb-item | - | 1 | -
41 | [bmb-logo](../ui-angular/src/lib/components/bmb-logo/) | 1 | bmb-check-external-link-button | - | 1 | -
42 | [bmb-media-card](../ui-angular/src/lib/components/bmb-media-card/) | 1 | bmb-user-image | - | 1 | -
43 | [bmb-step-progress-bar](../ui-angular/src/lib/components/bmb-step-progress-bar/) | 1 | bmb-focus-element | - | 1 | BmbLayoutDirective, BmbLayoutItemDirective, BmbSelectorDirective, BmbTranslationsService, BmbVerticalLayoutDirective, BmbVerticalLayoutItemDirective
44 | [bmb-theme](../ui-angular/src/lib/components/bmb-theme/) | 1 | bmb-switch | - | 1 | -
45 | [bmb-frequent-apps-selector](../ui-angular/src/lib/components/bmb-frequent-apps-selector/) | 1 | bmb-interactive-icon | - | 0 | -
46 | [bmb-invoice](../ui-angular/src/lib/components/bmb-invoice/) | 1 | bmb-badge | - | 0 | -
47 | [bmb-simple-header](../ui-angular/src/lib/components/bmb-simple-header/) | 1 | bmb-action-icon | - | 0 | BmbLayoutDirective, BmbLayoutItemDirective
48 | [bmb-student-activity-card](../ui-angular/src/lib/components/bmb-student-activity-card/) | 1 | bmb-badge | - | 0 | -
49 | [bmb-text-link](../ui-angular/src/lib/components/bmb-text-link/) | 1 | bmb-check-external-link-button | bmb-icon | 9 | -
50 | [bmb-item](../ui-angular/src/lib/components/bmb-item/) | 1 | bmb-text-link | bmb-icon | 8 | BmbLayoutDirective, BmbLayoutItemDirective, BmbVerticalLayoutDirective, BmbVerticalLayoutItemDirective
51 | [bmb-tabs](../ui-angular/src/lib/components/bmb-tabs/) | 1 | bmb-action-icon | bmb-notification-counter | 6 | BmbFullTextDirective
52 | [bmb-image](../ui-angular/src/lib/components/bmb-image/) | 1 | bmb-button-icon | bmb-simple-text | 3 | -
53 | [bmb-action-container](../ui-angular/src/lib/components/bmb-action-container/) | 1 | bmb-action-icon | bmb-icon | 2 | BmbLayoutDirective, BmbLayoutItemDirective
54 | [bmb-balance-overview](../ui-angular/src/lib/components/bmb-balance-overview/) | 1 | bmb-progress-circle | bmb-legend | 1 | -
55 | [bmb-home-section](../ui-angular/src/lib/components/bmb-home-section/) | 1 | bmb-container | bmb-icon | 0 | -
56 | [bmb-sounds-card](../ui-angular/src/lib/components/bmb-sounds-card/) | 1 | bmb-media-card | bmb-icon | 0 | -
57 | [bmb-dropdown-content](../ui-angular/src/lib/components/utils/bmb-dropdown-content/) | 1 | bmb-check-external-link-button | bmb-divider, bmb-icon | 6 | -
58 | [bmb-interactive-item](../ui-angular/src/lib/components/bmb-interactive-item/) | 1 | bmb-item | bmb-icon, bmb-title | 0 | BmbLayoutDirective, BmbLayoutItemDirective
59 | [bmb-datepicker](../ui-angular/src/lib/components/bmb-datepicker/) | 2 | bmb-action-icon, bmb-input | - | 3 | BmbButtonDirective, BmbLayoutDirective, BmbLayoutItemDirective, BmbProjectionContentService, BmbTranslationsService
60 | [bmb-dropdown-menu](../ui-angular/src/lib/components/bmb-dropdown-menu/) | 2 | bmb-action-icon, bmb-dropdown-content | - | 3 | BmbProjectionContentService
61 | [bmb-header-mitec](../ui-angular/src/lib/components/bmb-header-mitec/) | 2 | bmb-mitec-logo-animation, bmb-navigation-bar | - | 2 | -
62 | [bmb-academic-progress](../ui-angular/src/lib/components/bmb-academic-progress/) | 2 | bmb-container, bmb-focus-element | - | 1 | BmbLayoutDirective, BmbLayoutItemDirective
63 | [bmb-bottom-navigation-bar](../ui-angular/src/lib/components/bmb-bottom-navigation-bar/) | 2 | bmb-container, bmb-navigation-bar | - | 1 | -
64 | [bmb-input-phone-number](../ui-angular/src/lib/components/bmb-input-phone-number/) | 2 | bmb-dropdown, bmb-input | - | 1 | -
65 | [bmb-date-time-picker](../ui-angular/src/lib/components/bmb-date-time-picker/) | 2 | bmb-datepicker, bmb-timepicker | - | 0 | -
66 | [bmb-drag-drop](../ui-angular/src/lib/components/bmb-drag-drop/) | 2 | bmb-card, bmb-item | - | 0 | BmbDraggableDirective, BmbDropzoneDirective, BmbTranslationsService
67 | [bmb-list-items](../ui-angular/src/lib/components/bmb-list-items/) | 2 | bmb-action-icon, bmb-input | - | 0 | -
68 | [bmb-multi-dot-paginator](../ui-angular/src/lib/components/bmb-multi-dot-paginator/) | 2 | bmb-action-icon, bmb-fab | - | 0 | -
69 | [bmb-search-input](../ui-angular/src/lib/components/bmb-search-input/) | 2 | bmb-dropdown-content, bmb-input | - | 0 | ClickOutsideDirective
70 | [bmb-action-icon](../ui-angular/src/lib/components/bmb-action-icon/) | 2 | bmb-check-external-link-button, bmb-tooltip | bmb-icon | 36 | -
71 | [bmb-input](../ui-angular/src/lib/components/bmb-input/) | 2 | bmb-action-icon, bmb-tooltip | bmb-icon | 22 | -
72 | [bmb-action-menu](../ui-angular/src/lib/components/bmb-action-menu/) | 2 | bmb-container, bmb-title-content | bmb-divider | 4 | -
73 | [bmb-user-summary](../ui-angular/src/lib/components/bmb-user-summary/) | 2 | bmb-text-link, bmb-user-image | bmb-icon | 4 | BmbButtonDirective, BmbLayoutDirective, BmbLayoutItemDirective
74 | [bmb-progress-bar](../ui-angular/src/lib/components/bmb-progress-bar/) | 2 | bmb-action-container, bmb-text-link | bmb-value-counter | 2 | BmbLayoutDirective, BmbLayoutItemDirective, BmbVerticalLayoutDirective, BmbVerticalLayoutItemDirective
75 | [bmb-hito-card](../ui-angular/src/lib/components/bmb-hito-card/) | 2 | bmb-badge, bmb-card | bmb-icon | 1 | -
76 | [bmb-push-notification](../ui-angular/src/lib/components/bmb-push-notification/) | 2 | bmb-checkbox, bmb-user-image | bmb-icon | 1 | BmbButtonDirective, BmbNotificationService
77 | [bmb-totp](../ui-angular/src/lib/components/bmb-totp/) | 2 | bmb-container, bmb-input | bmb-icon | 1 | BmbButtonDirective
78 | [bmb-web-templates](../ui-angular/src/lib/components/bmb-web-templates/) | 2 | bmb-sidebar, bmb-top-bar | bmb-divider | 0 | BmbLayoutDirective, BmbLayoutItemDirective
79 | [bmb-notice-card](../ui-angular/src/lib/components/bmb-notice-card/) | 2 | bmb-action-icon, bmb-dot-paginator | bmb-divider, bmb-icon | 1 | BmbButtonDirective
80 | [bmb-sidebar](../ui-angular/src/lib/components/bmb-sidebar/) | 2 | bmb-action-icon, bmb-check-external-link-button | bmb-divider, bmb-icon | 1 | -
81 | [bmb-chevron-title-selector](../ui-angular/src/lib/components/bmb-chevron-title-selector/) | 3 | bmb-action-icon, bmb-three-cols, bmb-title-content | - | 2 | -
82 | [bmb-interactive-icon](../ui-angular/src/lib/components/bmb-interactive-icon/) | 3 | bmb-box-icon, bmb-check-external-link-button, bmb-tooltip | - | 2 | -
83 | [bmb-input-tags](../ui-angular/src/lib/components/bmb-input-tags/) | 3 | bmb-dropdown-content, bmb-input, bmb-tags | - | 1 | ClickOutsideDirective
84 | [bmb-user-profile](../ui-angular/src/lib/components/bmb-user-profile/) | 3 | bmb-header-mitec, bmb-text-link, bmb-user-summary | - | 1 | BmbButtonDirective
85 | [bmb-advertisement-card](../ui-angular/src/lib/components/bmb-advertisement-card/) | 3 | bmb-carousel, bmb-home-card, bmb-tabs | - | 0 | BmbButtonDirective, BmbTranslationsService
86 | [bmb-digital-id](../ui-angular/src/lib/components/bmb-digital-id/) | 3 | bmb-action-icon, bmb-image, bmb-user-summary | - | 0 | BmbButtonDirective
87 | [bmb-dropzone](../ui-angular/src/lib/components/bmb-dropzone/) | 3 | bmb-input, bmb-progress-bar, bmb-text-link | bmb-icon | 0 | BmbTranslationsService, BmbVerticalLayoutDirective, BmbVerticalLayoutItemDirective
88 | [bmb-header-mobile](../ui-angular/src/lib/components/bmb-header-mobile/) | 3 | bmb-container, bmb-logo, bmb-user-image | bmb-icon | 0 | -
89 | [bmb-dropdown](../ui-angular/src/lib/components/bmb-dropdown/) | 4 | bmb-action-icon, bmb-dropdown-content, bmb-input, bmb-tags | - | 4 | BmbLayoutDirective, BmbLayoutItemDirective, BmbProjectionContentService
90 | [bmb-login](../ui-angular/src/lib/components/bmb-login/) | 4 | bmb-checkbox, bmb-header-mitec, bmb-input, bmb-text-link | - | 1 | BmbButtonDirective, BmbTranslationsService, BmbUserProfileService
91 | [bmb-ai-chat-card](../ui-angular/src/lib/components/bmb-ai-chat-card/) | 4 | bmb-action-icon, bmb-bot-icon, bmb-chat-bar, bmb-home-card | - | 0 | BmbProjectionContentService, BmbTranslationsService
92 | [bmb-drawer-overlay](../ui-angular/src/lib/components/bmb-drawer-overlay/) | 4 | bmb-fab, bmb-inner-header, bmb-interactive-icon, bmb-tabs | - | 0 | -
93 | [bmb-notification-card](../ui-angular/src/lib/components/bmb-notification-card/) | 4 | bmb-alert-center, bmb-alert-center-detail, bmb-home-card, bmb-tabs | - | 0 | BmbNativeModalService, BmbProjectionContentService, BmbTranslationsService
94 | [bmb-chat-bubbles](../ui-angular/src/lib/components/bmb-chat-bubbles/) | 4 | bmb-bot-icon, bmb-container-button, bmb-text-link, bmb-user-image | bmb-icon | 1 | BmbTranslationsService
95 | [bmb-modal](../ui-angular/src/lib/components/bmb-modal/) | 4 | bmb-action-icon, bmb-overlay, bmb-three-cols, bmb-title-content | bmb-icon | 1 | BmbButtonDirective, BmbNativeModalService
96 | [bmb-card-button](../ui-angular/src/lib/components/bmb-card-button/) | 4 | bmb-badge, bmb-bot-icon, bmb-dropdown-menu, bmb-text-link | bmb-icon | 0 | -
97 | [bmb-header-section](../ui-angular/src/lib/components/bmb-header-section/) | 4 | bmb-action-icon, bmb-breadcrumb, bmb-container, bmb-navigation-bar | bmb-icon | 0 | -
98 | [bmb-pdf-library](../ui-angular/src/lib/components/libraries/bmb-pdf-library/) | 4 | bmb-button-icon, bmb-container, bmb-dropdown, bmb-paginator | bmb-divider | 0 | BmbButtonDirective
99 | [bmb-table-lite](../ui-angular/src/lib/components/bmb-table-lite/) | 4 | bmb-action-icon, bmb-checkbox, bmb-date-range, bmb-input | bmb-icon | 0 | -
100 | [bmb-tables](../ui-angular/src/lib/components/bmb-tables/) | 4 | bmb-action-icon, bmb-checkbox, bmb-date-range, bmb-input | bmb-icon | 0 | -
101 | [bmb-timestream-card](../ui-angular/src/lib/components/bmb-timestream-card/) | 4 | bmb-card, bmb-filter-card, bmb-home-card, bmb-timestream | bmb-icon | 0 | BmbTranslationsService
102 | [bmb-inner-header](../ui-angular/src/lib/components/bmb-inner-header/) | 5 | bmb-action-icon, bmb-container, bmb-input, bmb-three-cols, bmb-title-content | - | 5 | -
103 | [bmb-top-bar](../ui-angular/src/lib/components/bmb-top-bar/) | 5 | bmb-action-icon, bmb-button-icon, bmb-check-external-link-button, bmb-dropdown-menu, bmb-user-summary | - | 1 | BmbLayoutDirective, BmbLayoutItemDirective, BmbTranslationsService
104 | [bmb-portal](../ui-angular/src/lib/components/bmb-portal/) | 5 | bmb-modal, bmb-notice-card, bmb-overlay, bmb-push-notification, bmb-toast | - | 0 | BmbNativeModalService, BmbNotificationService, BmbProjectionContentService
105 | [bmb-title-content](../ui-angular/src/lib/components/bmb-title-content/) | 5 | bmb-bot-icon, bmb-box-icon, bmb-breadcrumb, bmb-container, bmb-user-image | bmb-icon | 8 | BmbFullTextDirective
106 | [bmb-login-onboarding](../ui-angular/src/lib/components/bmb-login-onboarding/) | 5 | bmb-login, bmb-mitec-logo-animation, bmb-step-progress-bar, bmb-totp, bmb-user-profile | bmb-icon | 1 | BmbButtonDirective, BmbLoginOnboardingService, BmbNativeModalService, BmbTranslationsService
107 | [bmb-timepicker](../ui-angular/src/lib/components/bmb-timepicker/) | 5 | bmb-action-icon, bmb-card, bmb-check-external-link-button, bmb-dropdown-content, bmb-input | bmb-icon | 1 | BmbButtonDirective, BmbLayoutGridDirective, BmbLayoutGridItemDirective, BmbProjectionContentService
108 | [bmb-list-group](../ui-angular/src/lib/components/bmb-list-group/) | 5 | bmb-badge, bmb-checkbox, bmb-image, bmb-radial, bmb-tooltip | bmb-icon | 0 | BmbListGroupStatusService
109 | [bmb-home-card](../ui-angular/src/lib/components/bmb-home-card/) | 6 | bmb-action-icon, bmb-action-menu, bmb-container, bmb-item, bmb-three-cols, bmb-title-content | - | 7 | BmbLayoutDirective, BmbLayoutItemDirective, BmbProjectionContentService
110 | [bmb-external-link](../ui-angular/src/lib/components/bmb-external-link/) | 6 | bmb-action-icon, bmb-bottom-navigation-bar, bmb-container, bmb-dropdown-content, bmb-three-cols, bmb-title-content | - | 1 | BmbProjectionContentService, BmbTranslationsService
111 | [bmb-mobile-templates](../ui-angular/src/lib/components/bmb-mobile-templates/) | 6 | bmb-calendar, bmb-card, bmb-container-button, bmb-external-link, bmb-inner-header, bmb-login-onboarding | - | 1 | BmbButtonDirective
112 | [bmb-filter-card](../ui-angular/src/lib/components/bmb-filter-card/) | 6 | bmb-checkbox, bmb-dropdown, bmb-input, bmb-radial, bmb-switch, bmb-tags | bmb-icon | 1 | BmbButtonDirective, BmbNativeModalService
113 | [bmb-account-statement](../ui-angular/src/lib/components/bmb-account-statement/) | 6 | bmb-balance-overview, bmb-card, bmb-inner-header, bmb-input, bmb-progress-bar, bmb-radial | bmb-divider | 0 | BmbButtonDirective, BmbLayoutDirective, BmbLayoutItemDirective, BmbNativeModalService
114 | [bmb-timestream](../ui-angular/src/lib/components/bmb-timestream/) | 6 | bmb-badge, bmb-card, bmb-hito-card, bmb-hito-list, bmb-tabs, bmb-user-image | bmb-divider, bmb-icon | 1 | BmbButtonDirective, BmbNativeModalService, BmbTranslationsService
115 | [bmb-grades](../ui-angular/src/lib/components/bmb-grades/) | 6 | bmb-academic-progress, bmb-chevron-title-selector, bmb-container, bmb-container-button, bmb-inner-header, bmb-title-content | bmb-divider, bmb-grade-value | 0 | BmbLayoutDirective, BmbLayoutItemDirective, BmbNativeModalService
116 | [bmb-home-card-chat](../ui-angular/src/lib/components/bmb-home-card-chat/) | 7 | bmb-action-icon, bmb-action-menu, bmb-bot-icon, bmb-chat-bar, bmb-chat-bubbles, bmb-home-card, bmb-item | - | 0 | BmbProjectionContentService, BmbTranslationsService
117 | [bmb-chat-bar](../ui-angular/src/lib/components/bmb-chat-bar/) | 7 | bmb-action-icon, bmb-action-menu, bmb-bot-icon, bmb-dot-paginator, bmb-file-attachment-picker, bmb-item, bmb-toast | bmb-icon | 2 | BmbChatAttachmentsService, BmbNativeModalService, BmbProjectionContentService, BmbTranslationsService, ClickOutsideDirective
118 | [bmb-search-card](../ui-angular/src/lib/components/bmb-search-card/) | 7 | bmb-bookmark, bmb-box-icon, bmb-home-card, bmb-input, bmb-loader, bmb-tabs, bmb-user-image | bmb-icon | 0 | BmbLayoutDirective, BmbLayoutItemDirective, BmbTranslationsService, BmbVerticalLayoutDirective
119 | [bmb-ai-chat-bubble](../ui-angular/src/lib/components/bmb-ai-chat-bubble/) | 7 | bmb-action-icon, bmb-bot-icon, bmb-file-attachment-picker, bmb-item, bmb-text-link, bmb-toast, bmb-user-image | bmb-divider, bmb-icon | 0 | BmbButtonDirective, BmbChatAttachmentsService, BmbTranslationsService, BmbVerticalLayoutDirective, BmbVerticalLayoutItemDirective
120 | [bmb-evaluation-rubric](../ui-angular/src/lib/components/bmb-evaluation-rubric/) | 7 | bmb-action-icon, bmb-container, bmb-focus-element, bmb-input, bmb-three-cols, bmb-title-content, bmb-tooltip | bmb-divider, bmb-icon | 0 | BmbButtonDirective, BmbLayoutDirective, BmbLayoutItemDirective
121 | [bmb-text-editor](../ui-angular/src/lib/components/bmb-text-editor/) | 8 | bmb-action-icon, bmb-action-menu, bmb-card, bmb-checkbox, bmb-form-validator, bmb-input, bmb-item, bmb-radial | - | 0 | BmbButtonDirective, BmbLayoutDirective, BmbLayoutItemDirective, BmbProjectionContentService, BmbTranslationsService, BmbVerticalLayoutDirective, BmbVerticalLayoutItemDirective
122 | [bmb-alert-center](../ui-angular/src/lib/components/bmb-alert-center/) | 8 | bmb-action-icon, bmb-alert-center-detail, bmb-badge, bmb-carousel, bmb-checkbox, bmb-loader, bmb-navigation-bar, bmb-tabs | bmb-icon | 1 | BmbAlertCenterService, BmbButtonDirective, BmbLayoutDirective, BmbLayoutGridDirective, BmbLayoutGridItemDirective, BmbLayoutItemDirective, BmbNativeModalService, BmbSwipeDirective, BmbSwipeLeftActionsDirective, BmbSwipeRightActionsDirective, BmbTranslationsService
123 | [bmb-calendar](../ui-angular/src/lib/components/bmb-calendar/) | 8 | bmb-action-icon, bmb-badge, bmb-checkbox, bmb-chevron-title-selector, bmb-inner-header, bmb-loader, bmb-pull-wedge, bmb-switch | bmb-divider, bmb-icon | 1 | BmbButtonDirective, BmbButtonGroupDirective, BmbCalendarComponentService, BmbCalendarService, BmbLayoutDirective, BmbLayoutGridDirective, BmbLayoutGridItemDirective, BmbLayoutItemDirective, BmbNativeModalService, BmbTranslationsService
124 | [bmb-container-button](../ui-angular/src/lib/components/bmb-container-button/) | 8 | bmb-action-icon, bmb-badge, bmb-bookmark, bmb-box-icon, bmb-check-external-link-button, bmb-dropdown-menu, bmb-three-cols, bmb-user-image | bmb-grade-value, bmb-icon, bmb-title | 4 | BmbFullTextDirective, BmbLayoutDirective, BmbLayoutItemDirective
125 | [bmb-form-validator](../ui-angular/src/lib/components/bmb-form-validator/) | 9 | bmb-checkbox, bmb-date-range, bmb-datepicker, bmb-dropdown, bmb-input, bmb-input-phone-number, bmb-input-tags, bmb-radial, bmb-switch | - | 1 | -
126 | [bmb-profile](../ui-angular/src/lib/components/bmb-profile/) | 11 | bmb-card, bmb-check-external-link-button, bmb-container-button, bmb-home-card, bmb-icon-item, bmb-loader, bmb-mobile-templates, bmb-radial, bmb-theme, bmb-user-image, bmb-user-summary | bmb-divider, bmb-icon | 0 | BmbButtonDirective, BmbLayoutDirective, BmbLayoutItemDirective
