import type { Type } from '@angular/core';
import type { IBmbColor } from 'ui-angular';
import { CalendarioExample } from './examples/organismos/calendario.example';
import calendarioSource from './examples/organismos/calendario.example.ts?source' with { loader: 'text' };
import { CentroNotificacionesExample } from './examples/organismos/centro-notificaciones.example';
import centroNotificacionesSource from './examples/organismos/centro-notificaciones.example.ts?source' with { loader: 'text' };
import { ButtonIconsHeadersExample } from './examples/patrones/button-icons-headers.example';
import buttonIconsHeadersSource from './examples/patrones/button-icons-headers.example.ts?source' with { loader: 'text' };
import { ButtonIconsSobrecargaExample } from './examples/patrones/button-icons-sobrecarga.example';
import buttonIconsSobrecargaSource from './examples/patrones/button-icons-sobrecarga.example.ts?source' with { loader: 'text' };
import { CtasCardsExample } from './examples/patrones/ctas-cards.example';
import ctasCardsSource from './examples/patrones/ctas-cards.example.ts?source' with { loader: 'text' };
import { CtasJerarquiaExample } from './examples/patrones/ctas-jerarquia.example';
import ctasJerarquiaSource from './examples/patrones/ctas-jerarquia.example.ts?source' with { loader: 'text' };
import { NavegacionContextualColumnasExample } from './examples/patrones/navegacion-contextual-columnas.example';
import navegacionContextualColumnasSource from './examples/patrones/navegacion-contextual-columnas.example.ts?source' with { loader: 'text' };
import { NavegacionContextualFlujoExample } from './examples/patrones/navegacion-contextual-flujo.example';
import navegacionContextualFlujoSource from './examples/patrones/navegacion-contextual-flujo.example.ts?source' with { loader: 'text' };
import { NavegacionStandAloneExample } from './examples/patrones/navegacion-stand-alone.example';
import navegacionStandAloneSource from './examples/patrones/navegacion-stand-alone.example.ts?source' with { loader: 'text' };
import { QuickViewBentoExample } from './examples/patrones/quick-view-bento.example';
import quickViewBentoSource from './examples/patrones/quick-view-bento.example.ts?source' with { loader: 'text' };
import { QuickViewEstadoVacioExample } from './examples/patrones/quick-view-estado-vacio.example';
import quickViewEstadoVacioSource from './examples/patrones/quick-view-estado-vacio.example.ts?source' with { loader: 'text' };

export type GallerySectionId = 'organismos' | 'patrones';

export interface GalleryCategory {
  id: GallerySectionId | 'componentes' | 'plantillas';
  title: string;
  indexTitle: string;
  description: string;
  icon: string;
  link: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    id: 'componentes',
    title: 'Componentes',
    indexTitle: 'Índice de componentes',
    icon: 'widgets',
    description: 'Controles y elementos básicos de una interfaz.',
    link: '/catalogo/componentes',
  },
  {
    id: 'organismos',
    title: 'Organismos',
    indexTitle: 'Índice de organismos',
    icon: 'dashboard_customize',
    description: 'Componentes que trabajan juntos para resolver una tarea.',
    link: '/catalogo/organismos',
  },
  {
    id: 'plantillas',
    title: 'Plantillas',
    indexTitle: 'Plantillas',
    icon: 'web',
    description: 'Estructuras reutilizables para organizar pantallas.',
    link: '/catalogo/plantillas',
  },
  {
    id: 'patrones',
    title: 'Patrones',
    indexTitle: 'Índice de patrones',
    icon: 'account_tree',
    description: 'Soluciones para decisiones de diseño recurrentes.',
    link: '/catalogo/patrones',
  },
];

export interface GallerySection {
  id: GallerySectionId;
  title: string;
  description: string;
  icon: string;
  color: IBmbColor;
}

export interface GalleryExample {
  id: string;
  title: string;
  description: string;
  fileName: string;
  source: string;
  component: Type<unknown>;
  preview: 'inline' | 'fullscreen';
  height?: string;
  autoHeightOnMobile?: boolean;
}

export interface GalleryItem {
  slug: string;
  section: GallerySectionId;
  title: string;
  description: string;
  icon: string;
  color: IBmbColor;
  rules: string[];
  referenceUrl?: string;
  group?: string;
  indexTitle?: string;
  examples: GalleryExample[];
}

export interface GallerySearchItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  section: string;
  label: string;
  link: string;
  keywords?: string;
  group?: string;
  indexTitle?: string;
}

export const GALLERY_COMPONENTS: GallerySearchItem[] = [
  {
    id: 'button',
    group: 'Button',
    title: 'Button',
    description: 'Ejecuta una acción, como guardar o continuar.',
    icon: 'buttons_alt',
    section: 'componentes',
    label: 'Componente · Button · Button',
    link: 'https://develop--65c3b4d1f966b98bb1f4e774.chromatic.com/?path=/docs/components-buttons-button--documentation',
  },
  {
    id: 'button-group',
    group: 'Button',
    title: 'Button group',
    description: 'Agrupa acciones relacionadas en un mismo conjunto.',
    icon: 'view_column',
    section: 'componentes',
    label: 'Componente · Button · Button group',
    link: 'https://develop--65c3b4d1f966b98bb1f4e774.chromatic.com/?path=/docs/components-buttons-button-group--documentation',
  },
  {
    id: 'button-icon',
    group: 'Button',
    title: 'Button icon',
    description: 'Ejecuta una acción con un icono en lugar de texto.',
    icon: 'touch_app',
    section: 'componentes',
    label: 'Componente · Button · Button icon',
    link: '/reserva-salas/pages/buttons/button-icon',
  },
  {
    id: 'card-button',
    group: 'Button',
    title: 'Card button',
    description: 'Abre un destino o contenido a partir de una tarjeta.',
    icon: 'space_dashboard',
    section: 'componentes',
    label: 'Componente · Button · Card button',
    link: '/reserva-salas/pages/buttons/card-button',
  },
  {
    id: 'container-button',
    group: 'Button',
    title: 'Container button',
    description: 'Presenta un acceso con título y contexto en una fila.',
    icon: 'view_agenda',
    section: 'componentes',
    label: 'Componente · Button · Container button',
    link: '/reserva-salas/pages/buttons/container-button-default',
  },
];

export const GALLERY_SECTIONS: GallerySection[] = [
  {
    id: 'organismos',
    title: 'Organismos',
    description:
      'Componentes completos listos para integrarse en una aplicación.',
    icon: 'widgets',
    color: 'blue-primary',
  },
  {
    id: 'patrones',
    title: 'Patrones UX',
    description:
      'Soluciones de diseño recomendadas por Bamboo, con ejemplos que puedes usar.',
    icon: 'auto_awesome_mosaic',
    color: 'green-light',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    slug: 'calendario',
    section: 'organismos',
    title: 'Calendario',
    description:
      'Muestra eventos por día, semana o mes, con filtros por tipo de evento.',
    icon: 'calendar_today',
    color: 'blue-primary',
    rules: [
      'Provee BmbCalendarService en el componente que usa el calendario.',
      'Carga los eventos con eventList.set() en formato ISO.',
      'Colócalo dentro de una home card para que llene el alto disponible.',
    ],
    examples: [
      {
        id: 'calendario',
        title: 'Calendario en home card',
        description:
          'Calendario semanal con eventos de ejemplo y filtros por tipo.',
        fileName: 'calendario.example.ts',
        source: calendarioSource,
        component: CalendarioExample,
        preview: 'inline',
        height: '640px',
      },
    ],
  },
  {
    slug: 'centro-de-notificaciones',
    section: 'organismos',
    title: 'Centro de notificaciones',
    description:
      'Agrupa las notificaciones por pestañas y permite marcarlas como leídas, favoritas o archivadas.',
    icon: 'notifications',
    color: 'red-primary',
    rules: [
      'Provee BmbAlertCenterService y carga las notificaciones con setAlerts().',
      'Actualiza el estado con updateAlerts() al recibir navigationBarEvents.',
      'Las acciones globales, como marcar todas como leídas, van en el header de la home card.',
    ],
    examples: [
      {
        id: 'centro-notificaciones',
        title: 'Centro de notificaciones en home card',
        description:
          'Notificaciones con pestañas, lectura, favoritas y archivado.',
        fileName: 'centro-notificaciones.example.ts',
        source: centroNotificacionesSource,
        component: CentroNotificacionesExample,
        preview: 'inline',
        height: '640px',
      },
    ],
  },
  {
    slug: 'alineacion-contenido-tablas',
    section: 'patrones',
    title: 'Alineación de contenido de tablas',
    description:
      'Alinea cada columna según el tipo de dato, incluido su encabezado.',
    icon: 'table_chart',
    color: 'blue-primary',
    referenceUrl:
      'https://develop--65c3b4d1f966b98bb1f4e774.chromatic.com/?path=/docs/components-containers-table--documentation',
    group: 'Tablas',
    rules: [
      'Texto, identificadores y fechas a la izquierda; cantidades y montos a la derecha.',
      'Centra los controles gráficos y coloca las acciones al final.',
      'Conserva estas reglas al ordenar, filtrar o desplazar la tabla, también en móvil.',
    ],
    examples: [],
  },
  {
    slug: 'botones-y-ctas',
    group: 'Botones',
    section: 'patrones',
    title: 'Botones y CTAs',
    description:
      'El peso visual de cada botón debe corresponder a la importancia real de la acción.',
    icon: 'call_to_action',
    color: 'blue-primary',
    referenceUrl:
      'https://bamboo.tec.mx/latest/patterns/botones-y-ct-as/descripcion-general-uzGHYD3Z',
    rules: [
      'Una sola acción principal por bloque.',
      'Con 2 CTAs: principal y secundaria; la principal nunca es más angosta y va a la derecha.',
      'Con 3 CTAs: una principal y dos secundarias de menor tamaño.',
      'Más de 3 opciones alternativas: usa Cards CTA del mismo ancho.',
      'En móvil los botones ocupan el 100% y se apilan con la principal arriba.',
    ],
    examples: [
      {
        id: 'ctas-jerarquia',
        title: 'Tarjeta con acción principal y secundaria',
        description:
          'Un plan con su información y dos CTAs: comprar (principal) y ver detalles.',
        fileName: 'ctas-jerarquia.example.ts',
        source: ctasJerarquiaSource,
        component: CtasJerarquiaExample,
        preview: 'inline',
      },
      {
        id: 'ctas-cards',
        title: 'Cards CTA para rutas alternativas',
        description:
          'Opciones sin jerarquía entre sí, apiladas y del mismo ancho.',
        fileName: 'ctas-cards.example.ts',
        source: ctasCardsSource,
        component: CtasCardsExample,
        preview: 'inline',
      },
    ],
  },
  {
    slug: 'navegacion-contextual',
    group: 'Navegación',
    section: 'patrones',
    title: 'Navegación contextual',
    description:
      'Rutas claras entre niveles de contenido para explorar y regresar sin perder la orientación.',
    icon: 'alt_route',
    color: 'blue-primary',
    referenceUrl:
      'https://bamboo.tec.mx/latest/patterns/navegacion-contextual/descripcion-general-qyzArQAw',
    rules: [
      'El chevron de regreso siempre va arriba a la izquierda del contenedor activo.',
      'Expandir una Quick View la lleva a pantalla completa, sin redirigir a otra pantalla.',
      'El multi-dot paginator lleva directamente a la columna correspondiente.',
      'El chevron nunca redirige fuera del flujo actual.',
      'En móvil las columnas cambian a scroll vertical.',
    ],
    examples: [
      {
        id: 'navegacion-contextual-columnas',
        title: 'Columnas, expandir y regresar',
        description:
          'Home con Quick Views en columnas: expande una card y regresa con el chevron.',
        fileName: 'navegacion-contextual-columnas.example.ts',
        source: navegacionContextualColumnasSource,
        component: NavegacionContextualColumnasExample,
        preview: 'inline',
        height: '560px',
        autoHeightOnMobile: true,
      },
      {
        id: 'navegacion-contextual-flujo',
        title: 'Regreso dentro de un flujo',
        description:
          'Entra al detalle de un trámite y regresa a la lista con el chevron.',
        fileName: 'navegacion-contextual-flujo.example.ts',
        source: navegacionContextualFlujoSource,
        component: NavegacionContextualFlujoExample,
        preview: 'inline',
        height: '420px',
      },
    ],
  },
  {
    slug: 'navegacion-stand-alone',
    group: 'Navegación',
    section: 'patrones',
    title: 'Navegación en sitios stand alone',
    description:
      'Estructura de navegación estándar para sitios stand alone: header, sidebar, subheader y slot.',
    icon: 'web',
    color: 'green-light',
    referenceUrl:
      'https://bamboo.tec.mx/latest/patterns/navegacion-en-sitios-stand-alone/descripcion-general-4OlnVkI1',
    rules: [
      'El header siempre es visible en las vistas principales.',
      'Usa sidebar cuando hay más de 5 opciones de navegación secundaria.',
      'El subheader comunica la sección en la que está la persona.',
      'La navegación conserva la misma posición y comportamiento en todas las vistas.',
    ],
    examples: [
      {
        id: 'navegacion-stand-alone',
        title: 'Sitio stand alone',
        description:
          'Header persistente, sidebar con 6 secciones, subheader y contenido.',
        fileName: 'navegacion-stand-alone.example.ts',
        source: navegacionStandAloneSource,
        component: NavegacionStandAloneExample,
        preview: 'fullscreen',
      },
    ],
  },
  {
    slug: 'quick-view-bento',
    group: 'Quick view',
    section: 'patrones',
    title: 'Quick view (Bento)',
    description:
      'Información resumida y prioritaria, organizada en bloques, para entender el estado de un vistazo.',
    icon: 'dashboard',
    color: 'blue-primary',
    referenceUrl:
      'https://bamboo.tec.mx/latest/patterns/quick-view-bento/descripcion-general-sXpYOT7k',
    rules: [
      'La card muestra estado, no ejecuta acciones.',
      'El contenido cabe sin scroll y se entiende en menos de 3 segundos.',
      'Para actuar, la persona pasa a la vista Full Screen.',
      'Sin información, muestra un estado vacío con un botón principal.',
    ],
    examples: [
      {
        id: 'quick-view-bento',
        title: 'Estado del flujo y accesos rápidos',
        description:
          'Una card con el avance de la inscripción y otra con accesos a servicios.',
        fileName: 'quick-view-bento.example.ts',
        source: quickViewBentoSource,
        component: QuickViewBentoExample,
        preview: 'inline',
      },
      {
        id: 'quick-view-estado-vacio',
        title: 'Estado vacío',
        description:
          'Sin actividades registradas: mensaje claro y una acción principal.',
        fileName: 'quick-view-estado-vacio.example.ts',
        source: quickViewEstadoVacioSource,
        component: QuickViewEstadoVacioExample,
        preview: 'inline',
      },
    ],
  },
  {
    slug: 'acciones-secundarias-tablas',
    group: 'Tablas',
    indexTitle: 'Acciones secundarias en tablas',
    section: 'patrones',
    title: 'Button icons en headers',
    description:
      'Header de página para acciones globales; header de componente para acciones sobre su contenido.',
    icon: 'more_horiz',
    color: 'green-light',
    referenceUrl:
      'https://bamboo.tec.mx/latest/patterns/ubicacion-de-button-icons-en-headers/descripcion-general-bSV3nogf',
    rules: [
      'Las acciones de contenido van en el header del componente que afectan.',
      'Cada button icon lleva tooltip.',
      'Si hay demasiadas acciones, las menos usadas van en el menú de más opciones.',
      'Las acciones destructivas nunca son visibles por defecto: van en el menú.',
      'La misma acción usa siempre el mismo ícono.',
    ],
    examples: [
      {
        id: 'button-icons-headers',
        title: 'Acciones globales y de contenido',
        description:
          'Ayuda en el header de la página; actualizar, filtrar y exportar en el header de la tabla.',
        fileName: 'button-icons-headers.example.ts',
        source: buttonIconsHeadersSource,
        component: ButtonIconsHeadersExample,
        preview: 'inline',
      },
      {
        id: 'button-icons-sobrecarga',
        title: 'Componente con muchas acciones',
        description:
          'Seis acciones: las más usadas visibles y el resto, incluida la destructiva, en el menú.',
        fileName: 'button-icons-sobrecarga.example.ts',
        source: buttonIconsSobrecargaSource,
        component: ButtonIconsSobrecargaExample,
        preview: 'inline',
      },
    ],
  },
];

export function galleryItemUrl(item: GalleryItem): string {
  return `/${item.section}/${item.slug}`;
}

export const GALLERY_SEARCH_ITEMS: GallerySearchItem[] = [
  ...GALLERY_COMPONENTS,
  ...GALLERY_ITEMS.map((item) => ({
    id: `${item.section}-${item.slug}`,
    title: item.title,
    description: item.description,
    keywords: item.rules.join(' '),
    group: item.group,
    indexTitle: item.indexTitle,
    icon: item.icon,
    section: item.section,
    label: `${item.section === 'patrones' ? 'Patrón' : 'Organismo'} · ${item.title}`,
    link: galleryItemUrl(item),
  })),
];

export function galleryItemsBySection(
  section: GallerySectionId,
): GalleryItem[] {
  return GALLERY_ITEMS.filter((item) => item.section === section);
}

export function findGalleryItem(
  section: string,
  slug: string,
): GalleryItem | undefined {
  return GALLERY_ITEMS.find(
    (item) => item.section === section && item.slug === slug,
  );
}

export function findGalleryExample(id: string): GalleryExample | undefined {
  return GALLERY_ITEMS.flatMap((item) => item.examples).find(
    (example) => example.id === id,
  );
}
