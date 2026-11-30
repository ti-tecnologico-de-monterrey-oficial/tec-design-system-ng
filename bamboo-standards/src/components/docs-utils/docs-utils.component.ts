import { ChangeDetectionStrategy, Component } from '@angular/core';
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
  nombre: string;
  firma: string;
  descripcion: string;
}

export interface IDocsUtilsGroup {
  id: string;
  titulo: string;
  etiqueta: string;
  color: 'info' | 'success' | 'warning';
  descripcion: string;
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
        <bmb-title
          componentTitle="Utilidades de documentación"
          subtitle="Helpers de docs/utils/utils.ts que generan el contenido Markdown de las historias de Storybook"
        />
      </div>

      <div bmbVerticalLayoutItem>
        <bmb-simple-text [text]="introduccion" [showFullText]="true" />
      </div>

      <bmb-divider bmbVerticalLayoutItem />

      <div bmbVerticalLayoutItem>
        <div bmbLayout gapSize="m" margin="none">
          @for (grupo of grupos; track grupo.id) {
            <bmb-card
              bmbLayoutItem
              [colSm]="4"
              [colLg]="6"
              type="normal"
              margin="none"
              borderRadius="m"
              [attr.id]="grupo.id"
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
                    [text]="grupo.etiqueta"
                    [appearance]="grupo.color"
                  />
                  <bmb-title
                    bmbLayoutItem
                    [componentTitle]="grupo.titulo"
                    titleSize="4"
                  />
                </section>
              </bmb-card-header>
              <bmb-card-content>
                <div bmbVerticalLayout gapSize="m">
                  <bmb-simple-text
                    bmbVerticalLayoutItem
                    [text]="grupo.descripcion"
                    [showFullText]="true"
                  />
                  @for (helper of grupo.helpers; track helper.nombre) {
                    <div bmbVerticalLayoutItem class="helper">
                      <div bmbVerticalLayout gapSize="xs">
                        <bmb-title
                          bmbVerticalLayoutItem
                          [componentTitle]="helper.nombre"
                          titleSize="5"
                        />
                        <code bmbVerticalLayoutItem>{{ helper.firma }}</code>
                        <bmb-simple-text
                          bmbVerticalLayoutItem
                          [text]="helper.descripcion"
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
  readonly introduccion =
    'Cada helper devuelve una cadena Markdown que se coloca en parameters.docs.description.component de una historia. Se combinan entre sí: por ejemplo, getGeneralDescription usa getDeprecatedDesc y getGeneralDocDescription.';

  readonly grupos: IDocsUtilsGroup[] = [
    {
      id: 'constantes',
      titulo: 'Constantes',
      etiqueta: 'Base',
      color: 'info',
      descripcion:
        'Títulos y bloques reutilizados en todas las páginas de documentación.',
      helpers: [
        {
          nombre: 'RELEVANT_TITLE',
          firma:
            '{ warning, important, note, configuration, example, deprecated, lts }',
          descripcion:
            'Encabezados con emoji para los bloques de alerta (Warning, Important, Note, Configuration, Example, Deprecated y LTS).',
        },
        {
          nombre: 'BlockquoteType',
          firma: '{ warning, note, important }',
          descripcion:
            'Marcadores de blockquote (> [!WARNING], > [!NOTE], > [!CALLOUT]) que definen el estilo de la alerta.',
        },
        {
          nombre: 'DESIGN_SYSTEM_TITLE y títulos de sección',
          firma:
            'DESIGN_SYSTEM_TITLE, DESCRIPTION_TITLE, SPECIAL_SPECIFICATIONS_TITLE, STORIES_TITLE, TITLE_OF_CONTROLS, PREVIEW_TITLE, TOC_TITLE, SANDBOX_TITLE',
          descripcion:
            'Textos fijos de las secciones: Description, Considerations / Restrictions, Variant templates, Properties / Events, Preview, On this page y Sandbox.',
        },
        {
          nombre: 'TOC_OBJ',
          firma: '{ title, headingSelector }',
          descripcion:
            'Configuración de la tabla de contenido: toma los encabezados h2 y h3 bajo el título "On this page".',
        },
        {
          nombre: 'colorList',
          firma: 'string[]',
          descripcion:
            'Unión de todas las listas de colores de la marca (base, MiTec, creative, semantic y alert).',
        },
        {
          nombre:
            'SPACING_DESCRIPTION / TYPOGRAPHY_DESCRIPTION / FONT_FAMILY_DESCRIPTION / FULLSCREEN_DESC',
          firma: 'string',
          descripcion:
            'Textos reutilizables para explicar espaciado, tipografía y la vista de pantalla completa.',
        },
      ],
    },
    {
      id: 'estructura',
      titulo: 'Estructura de página',
      etiqueta: 'Storybook',
      color: 'success',
      descripcion:
        'Bloques de Storybook que componen el orden de una página de documentación.',
      helpers: [
        {
          nombre: 'getPageStructureForFoundationStories',
          firma: '() => unknown[]',
          descripcion:
            'Devuelve Title, Description, Heading de vista previa, Primary y Controls. Se usa en las historias de fundamentos.',
        },
        {
          nombre: 'getPageStructureForTemplateStories',
          firma: '() => unknown[]',
          descripcion:
            'Igual que la anterior, pero sin Controls. Se usa en las historias de plantillas.',
        },
      ],
    },
    {
      id: 'formato',
      titulo: 'Formato y atributos',
      etiqueta: 'Utilidad',
      color: 'warning',
      descripcion:
        'Funciones para dar formato a nombres y construir los atributos que se muestran en los ejemplos.',
      helpers: [
        {
          nombre: 'getFormatName',
          firma: '(name, separator = "", replace = "") => string',
          descripcion:
            'Pone la primera letra en mayúscula y reemplaza el separador. Si el separador es una expresión regular solo hace el reemplazo.',
        },
        {
          nombre: 'generateLabel',
          firma: '(inputName: string) => string',
          descripcion:
            'Convierte un nombre con guion bajo en una etiqueta con espacios.',
        },
        {
          nombre: 'attributes / attributesText',
          firma: '(object: Record<string, unknown>) => string',
          descripcion:
            'attributes arma los atributos de plantilla: texto como clave="valor", funciones como (clave)=\'clave($event)\' y el resto como [clave]. attributesText devuelve solo el valor de test_text.',
        },
        {
          nombre: 'getOnEvent',
          firma:
            '(name, paramName, type = "MouseEvent", isHandle = false, additionalBlock = "") => IBmbOnEvent',
          descripcion:
            'Genera el ejemplo de manejador de un evento y el valor de la propiedad. Con type "void" omite el parámetro $event.',
        },
        {
          nombre: 'getStoryTitle',
          firma: '(fullTitle: string) => string',
          descripcion:
            'Devuelve el último segmento de un título de historia (después de la última "/").',
        },
        {
          nombre: 'getStoryLink',
          firma:
            '({ title, showFullLinkName, isPreURL, urlId, alias }) => string',
          descripcion:
            'Crea un enlace Markdown a la documentación de otra historia. Permite alias, ancla (urlId) y prefijo /?path=.',
        },
        {
          nombre: 'getAccordionDetail',
          firma: '(title, content) => string',
          descripcion:
            'Envuelve contenido en el acordeón HTML de documentación usando details y summary.',
        },
      ],
    },
    {
      id: 'alertas',
      titulo: 'Alertas y mensajes',
      etiqueta: 'Contenido',
      color: 'warning',
      descripcion:
        'Bloques de aviso (blockquote) y mensajes estándar que se repiten entre componentes.',
      helpers: [
        {
          nombre: 'getAlertBlockquote',
          firma:
            '(content, { title, blockquoteType, isRelevantTitle, isHeader }) => string',
          descripcion:
            'Base de todas las alertas: arma el blockquote con tipo, título y contenido.',
        },
        {
          nombre: 'getDeprecatedDesc',
          firma: '({ type, isHeaderL2, isBlockquote }) => string',
          descripcion:
            'Aviso de elemento obsoleto. Si el tipo es "property" agrega que se eliminará en versiones futuras.',
        },
        {
          nombre:
            'getEmptyStateMessage / getOutOfModalUseMessage / getActionMenuAlert',
          firma: '() => string',
          descripcion:
            'Mensajes predefinidos: uso de empty state, implementar fuera de Modal y la etiqueta #actionMenuItem del Action menu.',
        },
        {
          nombre: 'getTECParticularitiesMessage',
          firma:
            '(element = "", { isParticularity, isSpecificRestriction }) => string',
          descripcion:
            'Advierte que un elemento es exclusivo de la marca TEC (o de TEC y TECMI) y no puede usarse en otras.',
        },
        {
          nombre:
            'getFullScreenDesc / getElementUsesDesc / getReferenceRecommendationForVariable',
          firma: '(...) => string',
          descripcion:
            'Notas de pantalla completa, de elemento usado en un ejemplo y de referencia a la documentación de variables.',
        },
      ],
    },
    {
      id: 'descripciones',
      titulo: 'Descripciones y secciones',
      etiqueta: 'Contenido',
      color: 'info',
      descripcion:
        'Piezas para armar la descripción general, las consideraciones y las referencias técnicas.',
      helpers: [
        {
          nombre: 'getGeneralDescription',
          firma: '(content, { generalDocLink, isDeprecated }) => string',
          descripcion:
            'Sección Description con el contenido, el enlace a la documentación general y, opcionalmente, el aviso de obsoleto.',
        },
        {
          nombre: 'getGeneralDocDescription',
          firma: '(generalDocLink, generalDescription?) => string',
          descripcion:
            'Construye una referencia Markdown a documentación general con texto personalizable.',
        },
        {
          nombre: 'getGeneralComponentDescription',
          firma:
            '({ name, type, additional, alternativeDescription }) => string',
          descripcion:
            'Frase estándar "bmb-nombre es un componente Bamboo que permite...". Las directivas se escriben sin guion.',
        },
        {
          nombre: 'getSpecialSpecifications',
          firma: '(content, { showAdditionalBlockquote }) => string',
          descripcion: 'Sección Considerations / Restrictions.',
        },
        {
          nombre: 'getTechnicalDocReferences / getTechnicalOneReference',
          firma: '({ references, isFullScreenDesc }) / (title) => string',
          descripcion:
            'Lista de enlaces a la documentación técnica. getTechnicalOneReference es el atajo para una sola referencia.',
        },
        {
          nombre: 'getFieldDescription',
          firma:
            '(componentName, additionalDescription, generalDocLink) => string',
          descripcion:
            'Descripción estándar de los campos de formulario: validaciones, mensajes de error y tooltips.',
        },
        {
          nombre: 'getLandingGeneralDesc / getStandaloneGeneralDesc',
          firma: '(name: string) => string',
          descripcion:
            'Descripciones para las plantillas de Landing y sitios Stand alone con sus enlaces de referencia.',
        },
        {
          nombre: 'getAuxiliaryDescription',
          firma: '(principal, auxiliary) => string',
          descripcion:
            'Explica cómo un elemento auxiliar complementa al componente principal.',
        },
        {
          nombre: 'getGridGeneratorLink',
          firma: '() => string',
          descripcion:
            'Genera la sección con el enlace a la herramienta de generación de grids.',
        },
        {
          nombre:
            'getFoundationDescriptions / getHelpDescriptionForGeneratingVariables',
          firma: '(element, ...) => string',
          descripcion:
            'Textos de las páginas de fundamentos y de la herramienta de variables.',
        },
      ],
    },
    {
      id: 'ejemplos',
      titulo: 'Arquitectura y ejemplos de código',
      etiqueta: 'Código',
      color: 'success',
      descripcion:
        'Bloques con la arquitectura DOM y los ejemplos TypeScript/HTML de uso.',
      helpers: [
        {
          nombre: 'getArchitectureSection',
          firma:
            '(architectureBlock, { storyType, parentArchitecture }) => string',
          descripcion:
            'Sección DOM Architecture. Convierte el bloque HTML en blockquote y enlaza la arquitectura de los padres.',
        },
        {
          nombre: 'getCheckboxOrRadialArchitecture',
          firma: '(type: string) => string',
          descripcion: 'Arquitectura DOM compartida por checkbox y radial.',
        },
        {
          nombre:
            'getBasicExampleBlock / getDescribeTypeTextBlock / getTypescriptExampleTextBlock',
          firma: '(inputName, ...) => string',
          descripcion:
            'Ejemplo básico: bloque TypeScript seguido del bloque HTML.',
        },
        {
          nombre:
            'getFormExampleBlock / getReactiveFormTitle / getHTMLFormExampleTextBlock',
          firma: '(...) => string',
          descripcion: 'Ejemplos de formulario reactivo (TypeScript y HTML).',
        },
        {
          nombre:
            'getTypographyDetail / getVariableAndClassesSizes / getVariableDetail / getSandboxConsiderationsDocumentation',
          firma: '(...) => string',
          descripcion:
            'Documentación de tipografía y variables CSS, incluyendo tamaños, clases y consideraciones del sandbox.',
        },
        {
          nombre:
            'getProviderExample / getProviderTypescriptExample / getProviderBlockExample',
          firma: '(bambooProviderName, additionalDetail?) => string',
          descripcion:
            'Ejemplos de registro de un provider de Bamboo en app.config.ts.',
        },
        {
          nombre:
            'getContainerButtonComponentDescription / getActionMenuItemComponentDescription',
          firma:
            '({ selectorName, variantName, componentName, parentName? }) => string',
          descripcion:
            'Descripción completa de las variantes de Container button y de los items de Action menu.',
        },
      ],
    },
  ];
}
