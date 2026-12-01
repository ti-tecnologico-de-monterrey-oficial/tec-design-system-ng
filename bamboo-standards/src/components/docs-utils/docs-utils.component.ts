import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BmbBadgeComponent } from '../../../../ui-angular/src/lib/components/bmb-badge/bmb-badge.component';
import {
  BmbCardComponent,
  BmbCardContentComponent,
  BmbCardHeaderComponent,
} from '../../../../ui-angular/src/lib/components/bmb-card/bmb-card.component';
import { BmbDividerComponent } from '../../../../ui-angular/src/lib/components/bmb-divider/bmb-divider.component';
import { BmbSimpleTextComponent } from '../../../../ui-angular/src/lib/components/bmb-simple-text/bmb-simple-text.component';
import { BmbTitleComponent } from '../../../../ui-angular/src/lib/components/bmb-title/bmb-title.component';
import { BmbLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout.directive';
import { BmbLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-layout-item.directive';
import { BmbVerticalLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout.directive';
import { BmbVerticalLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout-item.directive';

export interface IDocsUtilsHelper {
  name: string;
  signature: string;
  description: string;
}

export interface IDocsUtilsSection {
  id: string;
  order?: number;
  title: string;
  label: string;
  color: 'info' | 'success' | 'warning';
  description: string;
  helpers: IDocsUtilsHelper[];
}

@Component({
  selector: 'bamboo-docs-utils',
  standalone: true,
  imports: [
    BmbBadgeComponent,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbCardHeaderComponent,
    BmbDividerComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleTextComponent,
    BmbTitleComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="not-content" bmbVerticalLayout gapSize="l">
      <div bmbVerticalLayoutItem>
        <bmb-title [componentTitle]="copy.title" [subtitle]="copy.subtitle" />
      </div>

      <div bmbVerticalLayoutItem>
        <bmb-simple-text [text]="copy.introduction" [showFullText]="true" />
      </div>

      <div bmbVerticalLayoutItem>
        <bmb-title [componentTitle]="copy.contentsTitle" titleSize="4" />
        <ol>
          @for (section of orderedSections; track section.id) {
            <li>
              <a [href]="'#' + section.id">{{ groupTitle(section) }}</a>
            </li>
          }
        </ol>
      </div>

      <bmb-divider bmbVerticalLayoutItem />

      <div bmbVerticalLayoutItem>
        <div bmbVerticalLayout gapSize="m" margin="none">
          @for (section of orderedSections; track section.id) {
            <bmb-card
              bmbVerticalLayoutItem
              margin="none"
              [rowGrow]="1"
              [attr.id]="section.id"
            >
              <bmb-card-header>
                <section
                  bmbLayout
                  margin="none"
                  gapSize="m"
                  alignItems="center"
                  [dynamicCols]="true"
                >
                  <bmb-badge
                    bmbLayoutItem
                    [text]="groupLabel(section)"
                    [appearance]="section.color"
                  />
                  <bmb-title
                    bmbLayoutItem
                    [componentTitle]="sectionTitle(section)"
                    titleSize="4"
                  />
                </section>
              </bmb-card-header>
              <bmb-card-content>
                <div bmbVerticalLayout gapSize="m">
                  <bmb-simple-text
                    bmbVerticalLayoutItem
                    [text]="groupDescription(section)"
                    [showFullText]="true"
                  />
                  @for (helper of section.helpers; track helper.name) {
                    <div bmbVerticalLayoutItem class="helper">
                      <div bmbVerticalLayout gapSize="xs">
                        <bmb-title
                          bmbVerticalLayoutItem
                          [componentTitle]="helper.name"
                          titleSize="5"
                        />
                        <code bmbVerticalLayoutItem>{{
                          helper.signature
                        }}</code>
                        <bmb-simple-text
                          bmbVerticalLayoutItem
                          [text]="helperDescription(section, helper)"
                          [showFullText]="true"
                        />
                      </div>
                    </div>
                  }
                </div>
              </bmb-card-content>
            </bmb-card>
          }
        </div>
      </div>
    </div>
  `,
})
export class DocsUtilsComponent {
  @Input() locale: 'es' | 'en' = 'es';

  get copy() {
    return this.locale === 'en'
      ? {
          title: 'Documentation utilities',
          subtitle:
            'Helpers from docs/utils/utils.ts that generate Markdown content for Storybook stories',
          contentsTitle: 'On this page',
          introduction:
            'Each helper returns a Markdown string used in parameters.docs.description.component for a story. Helpers can be composed; for example, getGeneralDescription uses getDeprecatedDesc and getGeneralDocDescription.',
        }
      : {
          title: 'Utilidades de documentación',
          subtitle:
            'Helpers de docs/utils/utils.ts que generan el contenido Markdown de las historias de Storybook',
          contentsTitle: 'En esta página',
          introduction:
            'Cada helper devuelve una cadena Markdown que se coloca en parameters.docs.description.component de una historia. Se combinan entre sí: por ejemplo, getGeneralDescription usa getDeprecatedDesc y getGeneralDocDescription.',
        };
  }

  private readonly englishGroups: Record<
    string,
    {
      title: string;
      label: string;
      description: string;
      helpers: Record<string, string>;
    }
  > = {
    'general-constants': {
      title: 'General constants',
      label: 'Base',
      description: 'Titles and blocks reused throughout the documentation.',
      helpers: {
        'DESIGN_SYSTEM_TITLE and section title constants':
          'DESIGN_SYSTEM_TITLE and section headings',
        FULLSCREEN_DESC:
          'Reusable note explaining the fullscreen preview limitation in Storybook.',
        TOC_OBJ:
          'Table of contents configuration: includes h2 and h3 headings under “On this page”.',
      },
    },
    'page-structure': {
      title: 'Page structure',
      label: 'Storybook',
      description:
        'Storybook blocks that define the order of a documentation page.',
      helpers: {
        getPageStructureForFoundationStories:
          'Returns Title, Description, Preview heading, Primary, and Controls for foundation stories.',
        getPageStructureForTemplateStories:
          'Returns the same page structure without Controls for template stories.',
      },
    },
    'attribute-formatting-utilities': {
      title: 'Attribute formatting utilities',
      label: 'Utility',
      description: 'Helpers that format template attributes shown in examples.',
      helpers: {
        'attributes / attributesText':
          'attributes formats strings as key="value", functions as (key)=\'key($event)\', and other values as [key]. attributesText returns only test_text.',
      },
    },
    'alerts-and-callout-blocks': {
      title: 'Alerts and callout blocks',
      label: 'Content',
      description: 'Reusable blockquotes and standard messages for components.',
      helpers: {
        'RELEVANT_TITLE / BlockquoteType':
          'Emoji-prefixed alert headings and blockquote markers for Warning, Note, and Important/CALLOUT messages.',
        getAlertBlockquote:
          'Builds an alert blockquote from its type, title, and content.',
        getDeprecatedDesc:
          'Creates a deprecation notice. For properties, it also states that removal is planned for a future release.',
        'getEmptyStateMessage / getOutOfModalUseMessage / getActionMenuAlert':
          'Predefined messages for empty states, implementing outside Modal, and adding the #actionMenuItem tag.',
        getTECParticularitiesMessage:
          'Warns when an element is exclusive to the TEC brand, or TEC and TECMI, and cannot be used by other brands.',
        'getFullScreenDesc / getElementUsesDesc / getReferenceRecommendationForVariable':
          'Notes about fullscreen display, elements used in examples, and the variables documentation.',
      },
    },
    'general-component-descriptions': {
      title: 'General component descriptions',
      label: 'Content',
      description:
        'Building blocks for general descriptions, considerations, and technical references.',
      helpers: {
        getGeneralDescription:
          'Creates the Description section with content, an optional general documentation link, and an optional deprecation notice.',
        getGeneralDocDescription:
          'Creates a Markdown link to general documentation with customizable link text.',
        getGeneralComponentDescription:
          'Builds a standard sentence describing a Bamboo component. Directive selectors are written without a hyphen.',
        getSpecialSpecifications:
          'Creates the Considerations / Restrictions section.',
        'getTechnicalDocReferences / getTechnicalOneReference':
          'Builds a list of links to technical documentation. getTechnicalOneReference is the shortcut for a single reference.',
        getFieldDescription:
          'Standard description for form fields, including validation, error messages, and tooltips.',
        'getLandingGeneralDesc / getStandaloneGeneralDesc':
          'Descriptions for Landing and Stand-alone site templates with their reference links.',
        getAuxiliaryDescription:
          'Explains how an auxiliary element complements its main component.',
        getGridGeneratorLink:
          'Creates the section linking to the grid generator tool.',
        'getFoundationDescriptions / getHelpDescriptionForGeneratingVariables':
          'Copy for foundation pages and the variable-generation tool.',
      },
    },
    'code-examples-typescript--html--reactive-forms': {
      title: 'Code examples (TypeScript / HTML / Reactive forms)',
      label: 'Code',
      description: 'Builders for TypeScript, HTML, and reactive-form examples.',
      helpers: {
        'getBasicExampleBlock / getDescribeTypeTextBlock / getTypescriptExampleTextBlock':
          'Builds a basic example with a TypeScript block followed by an HTML block.',
        'getFormExampleBlock / getReactiveFormTitle / getHTMLFormExampleTextBlock':
          'Builds TypeScript and HTML examples for reactive forms.',
      },
    },
    imports: {
      title: 'Imports',
      label: 'Source',
      description: 'Modules used by the documentation helpers.',
      helpers: {
        'Storybook documentation blocks':
          'Imports Controls, Description, Heading, Primary, and Title to compose Storybook docs pages.',
        'React element creation':
          'Uses createElement to build Storybook blocks from TypeScript.',
        'Shared list formatter':
          'Imports getListingOnOneLine to format lists used in generated descriptions.',
        'Foundation color tokens':
          'Imports the Bamboo base, MiTec, creative, semantic, and alert color lists.',
      },
    },
    'types-and-interfaces': {
      title: 'Types and interfaces',
      label: 'API',
      description:
        'Public contracts and internal shapes used to describe events, stories, and CSS variables.',
      helpers: {
        'Exported type contracts':
          'IBmbOnEvent, IBmbStoryLink, IBmbStoryType, and IBmbOnEventType are exported for reuse by stories.',
        'Internal helper contracts':
          'IBmbVariableDesc and IBmbParentArchitectureType describe data consumed internally by variable and DOM-architecture helpers.',
      },
    },
    'name-and-link-utilities': {
      title: 'Name and link utilities',
      label: 'Utility',
      description:
        'Normalize labels and create links or collapsible documentation markup.',
      helpers: {
        getFormatName:
          'Capitalizes the first letter and replaces the separator. A regular expression only performs the replacement.',
        generateLabel: 'Converts a snake_case name into a label with spaces.',
        getStoryTitle:
          'Returns the last segment of a story title after the final slash.',
        getStoryLink:
          'Creates a Markdown link to another story’s documentation, with optional alias, anchor (urlId), and /?path= prefix.',
        getAccordionDetail:
          'Wraps content in the documentation accordion HTML using details and summary.',
      },
    },
    events: {
      title: 'Events',
      label: 'API',
      description: 'Helpers for documenting event types and handlers.',
      helpers: {
        getOnEvent:
          'Builds an event handler example and property value. With type "void", it omits the $event parameter.',
      },
    },
    'dom-architecture-sections': {
      title: 'DOM architecture sections',
      label: 'Structure',
      description: 'Helpers for documenting component DOM architecture.',
      helpers: {
        getArchitectureSection:
          'Creates the DOM Architecture section, formats its HTML as a blockquote, and links parent architectures.',
        getCheckboxOrRadialArchitecture:
          'Returns the shared DOM architecture markup for checkbox and radial controls.',
      },
    },
    'typography-and-design-tokens-foundations': {
      title: 'Typography and design tokens (foundations)',
      label: 'Foundations',
      description:
        'Guidance and examples for typography, spacing, CSS variables, and generated foundation tokens.',
      helpers: {
        'SPACING_DESCRIPTION / TYPOGRAPHY_DESCRIPTION / FONT_FAMILY_DESCRIPTION':
          'Reusable descriptions of spacing, typography, and the Poppins type scale.',
        'getFoundationDescriptions / getHelpDescriptionForGeneratingVariables':
          'Copy for foundation pages and the variable-generation tool.',
        getTypographyDetail:
          'Documents the type family and size scale, with an option for a compact or complete explanation.',
        getVariableDetail:
          'Builds an HTML example showing a CSS variable or class, including inherited child styles when requested.',
        getVariableAndClassesSizes:
          'Lists the supported spacing sizes and their approximate pixel values.',
        getSandboxConsiderationsDocumentation:
          'Combines variable guidance, warnings, implementation details, and the sandbox section.',
      },
    },
    'angular-providers': {
      title: 'Angular providers',
      label: 'Angular',
      description:
        'Examples for registering Bamboo providers in an Angular app.',
      helpers: {
        'getProviderBlockExample / getProviderExample / getProviderTypescriptExample':
          'Generates the providers array, a short provider snippet, or a full app.config.ts example.',
      },
    },
    'description-generators-for-component-variants': {
      title: 'Description generators for component variants',
      label: 'Components',
      description:
        'Complete description builders for specialized component variants.',
      helpers: {
        'getContainerButtonComponentDescription / getActionMenuItemComponentDescription':
          'Generates general descriptions, restrictions, and usage examples for Container button variants and Action menu items.',
      },
    },
    'color-list': {
      title: 'Color list',
      label: 'Foundations',
      description:
        'Combined color tokens available to the documentation tools.',
      helpers: {
        colorList:
          'Combines base, MiTec, creative, semantic, and alert color lists.',
      },
    },
    'documentation-checklist-internal-comment': {
      title: 'Documentation checklist (internal comment)',
      label: 'Internal',
      description:
        'The source comment keeps a checklist and snippets for authors preparing Storybook documentation.',
      helpers: {
        'Story documentation checklist':
          'Covers the page table of contents, tabs, name, description, DOM architecture, restrictions, reactive forms, TypeScript/HTML examples, properties/events, and variant templates.',
        'Reusable metadata snippets':
          'Includes starter patterns for controls.exclude and the !autodocs tag, plus references to description and event helpers.',
      },
    },
  };

  groupTitle(group: IDocsUtilsSection): string {
    return this.locale === 'en'
      ? (this.englishGroups[group.id]?.title ?? group.title)
      : group.title;
  }

  sectionTitle(group: IDocsUtilsSection): string {
    return group.order
      ? `${group.order}. ${this.groupTitle(group)}`
      : this.groupTitle(group);
  }

  groupLabel(group: IDocsUtilsSection): string {
    return this.locale === 'en'
      ? (this.englishGroups[group.id]?.label ?? group.label)
      : group.label;
  }

  groupDescription(group: IDocsUtilsSection): string {
    return this.locale === 'en'
      ? (this.englishGroups[group.id]?.description ?? group.description)
      : group.description;
  }

  helperDescription(
    group: IDocsUtilsSection,
    helper: IDocsUtilsHelper,
  ): string {
    return this.locale === 'en'
      ? (this.englishGroups[group.id]?.helpers[helper.name] ??
          helper.description)
      : helper.description;
  }

  get orderedSections(): IDocsUtilsSection[] {
    return [...this.sections].sort(
      (left, right) => (left.order ?? 0) - (right.order ?? 0),
    );
  }

  readonly sections: IDocsUtilsSection[] = [
    {
      id: 'general-constants',
      order: 3,
      title: 'Constantes generales',
      label: 'Base',
      color: 'info',
      description:
        'Títulos y bloques reutilizados en todas las páginas de documentación.',
      helpers: [
        {
          name: 'DESIGN_SYSTEM_TITLE and section title constants',
          signature:
            'DESIGN_SYSTEM_TITLE, TECHNICAL_DOC_TITLE, TECHNICAL_DOC_REFERENCES, DESCRIPTION_TITLE, SPECIAL_SPECIFICATIONS_TITLE, STORIES_TITLE, TITLE_OF_CONTROLS, PREVIEW_TITLE, TOC_TITLE, SANDBOX_TITLE',
          description:
            'Títulos públicos e internos de las secciones, incluida la referencia compartida a documentación técnica.',
        },
        {
          name: 'FULLSCREEN_DESC',
          signature: 'string',
          description:
            'Nota reutilizable que explica la limitación visual de la vista fullscreen en Storybook.',
        },
        {
          name: 'TOC_OBJ',
          signature: '{ title, headingSelector }',
          description:
            'Configuración de la tabla de contenido: toma los encabezados h2 y h3 bajo el título "On this page".',
        },
      ],
    },
    {
      id: 'page-structure',
      order: 4,
      title: 'Estructura de página',
      label: 'Storybook',
      color: 'success',
      description:
        'Bloques de Storybook que componen el orden de una página de documentación.',
      helpers: [
        {
          name: 'getPageStructureForFoundationStories',
          signature: '() => unknown[]',
          description:
            'Devuelve Title, Description, Heading de vista previa, Primary y Controls. Se usa en las historias de fundamentos.',
        },
        {
          name: 'getPageStructureForTemplateStories',
          signature: '() => unknown[]',
          description:
            'Igual que la anterior, pero sin Controls. Se usa en las historias de plantillas.',
        },
      ],
    },
    {
      id: 'attribute-formatting-utilities',
      order: 5,
      title: 'Utilidades de formato de atributos',
      label: 'Utilidad',
      color: 'warning',
      description:
        'Funciones para dar formato a nombres y construir los atributos que se muestran en los ejemplos.',
      helpers: [
        {
          name: 'attributes / attributesText',
          signature: '(object: Record<string, unknown>) => string',
          description:
            'attributes arma los atributos de plantilla: texto como clave="valor", funciones como (clave)=\'clave($event)\' y el resto como [clave]. attributesText devuelve solo el valor de test_text.',
        },
      ],
    },
    {
      id: 'alerts-and-callout-blocks',
      order: 8,
      title: 'Alertas y bloques callout',
      label: 'Contenido',
      color: 'warning',
      description:
        'Bloques de aviso (blockquote) y mensajes estándar que se repiten entre componentes.',
      helpers: [
        {
          name: 'RELEVANT_TITLE / BlockquoteType',
          signature: 'Alert headings and blockquote markers',
          description:
            'Constantes para títulos de alerta y marcadores Warning, Note e Important/CALLOUT.',
        },
        {
          name: 'getAlertBlockquote',
          signature:
            '(content, { title, blockquoteType, isRelevantTitle, isHeader }) => string',
          description:
            'Base de todas las alertas: arma el blockquote con tipo, título y contenido.',
        },
        {
          name: 'getDeprecatedDesc',
          signature: '({ type, isHeaderL2, isBlockquote }) => string',
          description:
            'Aviso de elemento obsoleto. Si el tipo es "property" agrega que se eliminará en versiones futuras.',
        },
        {
          name: 'getEmptyStateMessage / getOutOfModalUseMessage / getActionMenuAlert',
          signature: '() => string',
          description:
            'Mensajes predefinidos: uso de empty state, implementar fuera de Modal y la etiqueta #actionMenuItem del Action menu.',
        },
        {
          name: 'getTECParticularitiesMessage',
          signature:
            '(element = "", { isParticularity, isSpecificRestriction }) => string',
          description:
            'Advierte que un elemento es exclusivo de la marca TEC (o de TEC y TECMI) y no puede usarse en otras.',
        },
        {
          name: 'getFullScreenDesc / getElementUsesDesc / getReferenceRecommendationForVariable',
          signature: '(...) => string',
          description:
            'Notas de pantalla completa, de elemento usado en un ejemplo y de referencia a la documentación de variables.',
        },
      ],
    },
    {
      id: 'general-component-descriptions',
      order: 11,
      title: 'Descripciones generales de componentes',
      label: 'Contenido',
      color: 'info',
      description:
        'Piezas para armar la descripción general, las consideraciones y las referencias técnicas.',
      helpers: [
        {
          name: 'getGeneralDescription',
          signature: '(content, { generalDocLink, isDeprecated }) => string',
          description:
            'Sección Description con el contenido, el enlace a la documentación general y, opcionalmente, el aviso de obsoleto.',
        },
        {
          name: 'getGeneralDocDescription',
          signature: '(generalDocLink, generalDescription?) => string',
          description:
            'Construye una referencia Markdown a documentación general con texto personalizable.',
        },
        {
          name: 'getGeneralComponentDescription',
          signature:
            '({ name, type, additional, alternativeDescription }) => string',
          description:
            'Frase estándar "bmb-nombre es un componente Bamboo que permite...". Las directivas se escriben sin guion.',
        },
        {
          name: 'getSpecialSpecifications',
          signature: '(content, { showAdditionalBlockquote }) => string',
          description: 'Sección Considerations / Restrictions.',
        },
        {
          name: 'getTechnicalDocReferences / getTechnicalOneReference',
          signature: '({ references, isFullScreenDesc }) / (title) => string',
          description:
            'Lista de enlaces a la documentación técnica. getTechnicalOneReference es el atajo para una sola referencia.',
        },
        {
          name: 'getFieldDescription',
          signature:
            '(componentName, additionalDescription, generalDocLink) => string',
          description:
            'Descripción estándar de los campos de formulario: validaciones, mensajes de error y tooltips.',
        },
        {
          name: 'getLandingGeneralDesc / getStandaloneGeneralDesc',
          signature: '(name: string) => string',
          description:
            'Descripciones para las plantillas de Landing y sitios Stand alone con sus enlaces de referencia.',
        },
        {
          name: 'getAuxiliaryDescription',
          signature: '(principal, auxiliary) => string',
          description:
            'Explica cómo un elemento auxiliar complementa al componente principal.',
        },
        {
          name: 'getGridGeneratorLink',
          signature: '() => string',
          description:
            'Genera la sección con el enlace a la herramienta de generación de grids.',
        },
      ],
    },
    {
      id: 'code-examples-typescript--html--reactive-forms',
      order: 10,
      title: 'Ejemplos de código (TypeScript / HTML / formularios reactivos)',
      label: 'Código',
      color: 'success',
      description:
        'Bloques con la arquitectura DOM y los ejemplos TypeScript/HTML de uso.',
      helpers: [
        {
          name: 'getBasicExampleBlock / getDescribeTypeTextBlock / getTypescriptExampleTextBlock',
          signature: '(inputName, ...) => string',
          description:
            'Ejemplo básico: bloque TypeScript seguido del bloque HTML.',
        },
        {
          name: 'getFormExampleBlock / getReactiveFormTitle / getHTMLFormExampleTextBlock',
          signature: '(...) => string',
          description: 'Ejemplos de formulario reactivo (TypeScript y HTML).',
        },
      ],
    },
    {
      id: 'imports',
      order: 1,
      title: 'Imports',
      label: 'Source',
      color: 'info',
      description:
        'Módulos externos y utilidades compartidas que usa el archivo.',
      helpers: [
        {
          name: 'Storybook documentation blocks',
          signature:
            'Controls, Description, Heading, Primary, Title <- @storybook/addon-docs/blocks',
          description:
            'Componentes que forman la página y vista previa de la documentación de Storybook.',
        },
        {
          name: 'React element creation',
          signature: 'createElement <- react',
          description:
            'Crea los elementos de Storybook devueltos por los helpers de estructura.',
        },
        {
          name: 'Shared list formatter',
          signature: 'getListingOnOneLine <- shared/logic/utils',
          description:
            'Formatea listados en una línea para los bloques de variables y fundamentos.',
        },
        {
          name: 'Foundation color tokens',
          signature:
            'BMB_*_COLOR_LIST <- shared/types/foundations/colors/color-type',
          description:
            'Aporta las listas de color base, MiTec, creative, semantic y alert.',
        },
      ],
    },
    {
      id: 'types-and-interfaces',
      order: 2,
      title: 'Tipos e interfaces',
      label: 'API',
      color: 'success',
      description:
        'Contratos exportados y tipos internos usados para modelar eventos, historias y variables.',
      helpers: [
        {
          name: 'Contratos exportados',
          signature:
            'IBmbOnEvent · IBmbStoryLink · IBmbStoryType · IBmbOnEventType',
          description:
            'Tipos disponibles para describir eventos, enlaces a historias, categorías de historia y eventos emitidos.',
        },
        {
          name: 'Contratos internos',
          signature: 'IBmbVariableDesc · IBmbParentArchitectureType',
          description:
            'Interfaces privadas que describen variables de diseño y relaciones entre arquitecturas DOM.',
        },
      ],
    },
    {
      id: 'name-and-link-utilities',
      order: 6,
      title: 'Utilidades de nombres y enlaces',
      label: 'Utilidad',
      color: 'warning',
      description:
        'Normaliza nombres y crea enlaces o marcado plegable para la documentación.',
      helpers: [
        {
          name: 'getFormatName',
          signature: '(name, separator = "", replace = "") => string',
          description:
            'Pone la primera letra en mayúscula y reemplaza el separador. Si recibe una expresión regular, solo aplica el reemplazo.',
        },
        {
          name: 'generateLabel',
          signature: '(inputName: string) => string',
          description:
            'Convierte un nombre snake_case en una etiqueta con espacios.',
        },
        {
          name: 'getStoryTitle',
          signature: '(fullTitle: string) => string',
          description:
            'Devuelve el último segmento del título de una historia.',
        },
        {
          name: 'getStoryLink',
          signature:
            '({ title, showFullLinkName, isPreURL, urlId, alias }) => string',
          description:
            'Genera un enlace Markdown a otra historia; admite alias, ancla y prefijo de Storybook.',
        },
        {
          name: 'getAccordionDetail',
          signature: '(title, content) => string',
          description:
            'Envuelve contenido en el acordeón de documentación basado en details y summary.',
        },
      ],
    },
    {
      id: 'events',
      order: 7,
      title: 'Eventos',
      label: 'API',
      color: 'info',
      description: 'Construcción de ejemplos para handlers y eventos.',
      helpers: [
        {
          name: 'getOnEvent',
          signature:
            '(name, paramName, type = "MouseEvent", isHandle = false, additionalBlock = "") => IBmbOnEvent',
          description:
            'Genera el handler y el valor de la propiedad. Con type="void" omite el parámetro $event.',
        },
      ],
    },
    {
      id: 'dom-architecture-sections',
      order: 9,
      title: 'Secciones de arquitectura DOM',
      label: 'Estructura',
      color: 'success',
      description: 'Helpers que generan ejemplos de estructura DOM.',
      helpers: [
        {
          name: 'getArchitectureSection',
          signature:
            '(architectureBlock, { storyType, parentArchitecture }) => string',
          description:
            'Crea la sección DOM Architecture, convierte el HTML en blockquote y enlaza las arquitecturas padre.',
        },
        {
          name: 'getCheckboxOrRadialArchitecture',
          signature: '(type: string) => string',
          description:
            'Devuelve el marcado de arquitectura compartido por checkbox y radial.',
        },
      ],
    },
    {
      id: 'typography-and-design-tokens-foundations',
      order: 12,
      title: 'Tipografía y tokens de diseño (fundamentos)',
      label: 'Fundamentos',
      color: 'info',
      description:
        'Descripciones y ejemplos para tipografía, espaciado, variables CSS y fundamentos.',
      helpers: [
        {
          name: 'SPACING_DESCRIPTION / TYPOGRAPHY_DESCRIPTION / FONT_FAMILY_DESCRIPTION',
          signature: 'string',
          description:
            'Textos reutilizables para explicar spacing, tipografía y la familia Poppins.',
        },
        {
          name: 'getFoundationDescriptions / getHelpDescriptionForGeneratingVariables',
          signature: '(element, ...) => string',
          description:
            'Genera descripciones de fundamentos y guía para la herramienta de variables.',
        },
        {
          name: 'getTypographyDetail',
          signature: '(isCompleteDetail = true) => string',
          description:
            'Documenta la familia tipográfica y su escala de tamaños, en formato completo o compacto.',
        },
        {
          name: 'getVariableDetail',
          signature:
            '(element, classes, list, definitionClass, size, ...) => string',
          description:
            'Genera un ejemplo HTML de una variable o clase CSS y puede ilustrar estilos heredados.',
        },
        {
          name: 'getVariableAndClassesSizes',
          signature: '(element: string) => string',
          description:
            'Lista tamaños de espaciado y sus equivalencias aproximadas en píxeles.',
        },
        {
          name: 'getSandboxConsiderationsDocumentation',
          signature: '(element, introductionContent, content, ...) => string',
          description:
            'Combina recomendaciones de variables, advertencias, detalles de implementación y la sección Sandbox.',
        },
      ],
    },
    {
      id: 'angular-providers',
      order: 13,
      title: 'Providers de Angular',
      label: 'Angular',
      color: 'success',
      description: 'Ejemplos de registro de providers Bamboo en Angular.',
      helpers: [
        {
          name: 'getProviderBlockExample / getProviderExample / getProviderTypescriptExample',
          signature: '(bambooProviderName, additionalDetail?) => string',
          description:
            'Genera el arreglo providers, un snippet breve o un ejemplo completo de app.config.ts.',
        },
      ],
    },
    {
      id: 'description-generators-for-component-variants',
      order: 14,
      title: 'Generadores de descripción para variantes de componentes',
      label: 'Componentes',
      color: 'warning',
      description:
        'Generadores completos de documentación para variantes especializadas.',
      helpers: [
        {
          name: 'getContainerButtonComponentDescription / getActionMenuItemComponentDescription',
          signature:
            '({ selectorName, variantName, componentName, parentName? }) => string',
          description:
            'Construye descripción general, restricciones y ejemplos para variantes de Container button y Action menu.',
        },
      ],
    },
    {
      id: 'color-list',
      order: 15,
      title: 'Lista de colores',
      label: 'Fundamentos',
      color: 'info',
      description: 'Tokens de color combinados para las herramientas de docs.',
      helpers: [
        {
          name: 'colorList',
          signature: 'string[]',
          description:
            'Combina las listas de color base, MiTec, creative, semantic y alert.',
        },
      ],
    },
    {
      id: 'documentation-checklist-internal-comment',
      order: 16,
      title: 'Checklist de documentación (comentario interno)',
      label: 'Interno',
      color: 'warning',
      description:
        'El comentario al final de utils.ts conserva la lista de verificación y snippets para autores de historias.',
      helpers: [
        {
          name: 'Checklist de una historia',
          signature:
            'TOC · Tabs · Name · Description · DOM · Restrictions · Forms · TS/HTML · Properties/Events · Variants',
          description:
            'Verifica tabla de contenido, tabs, nombre, descripción, arquitectura DOM, restricciones, formularios reactivos, ejemplos, propiedades/eventos y plantillas de variantes.',
        },
        {
          name: 'Snippets de metadatos',
          signature: "controls.exclude · tags: ['!autodocs']",
          description:
            'El comentario también conserva plantillas de descripción y llamadas de ejemplo para helpers de eventos.',
        },
      ],
    },
  ];
}
