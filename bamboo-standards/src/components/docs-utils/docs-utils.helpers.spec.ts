import {
  BlockquoteType,
  DESIGN_SYSTEM_TITLE,
  RELEVANT_TITLE,
  TOC_OBJ,
  attributes,
  attributesText,
  colorList,
  generateLabel,
  getActionMenuAlert,
  getActionMenuItemComponentDescription,
  getAccordionDetail,
  getAlertBlockquote,
  getArchitectureSection,
  getAuxiliaryDescription,
  getBasicExampleBlock,
  getCheckboxOrRadialArchitecture,
  getContainerButtonComponentDescription,
  getDeprecatedDesc,
  getFieldDescription,
  getFormatName,
  getFoundationDescriptions,
  getFormExampleBlock,
  getGeneralDocDescription,
  getGeneralComponentDescription,
  getGeneralDescription,
  getGridGeneratorLink,
  getHelpDescriptionForGeneratingVariables,
  getHTMLFormExampleTextBlock,
  getLandingGeneralDesc,
  getOnEvent,
  getOutOfModalUseMessage,
  getPageStructureForFoundationStories,
  getPageStructureForTemplateStories,
  getProviderBlockExample,
  getProviderExample,
  getProviderTypescriptExample,
  getReactiveFormTitle,
  getSandboxConsiderationsDocumentation,
  getSpecialSpecifications,
  getStandaloneGeneralDesc,
  getStoryLink,
  getStoryTitle,
  getTECParticularitiesMessage,
  getTypographyDetail,
  getTechnicalOneReference,
  getTypescriptExampleTextBlock,
  getVariableAndClassesSizes,
  getVariableDetail,
} from '../../../../docs/utils/utils';

describe('docs/utils/utils', () => {
  describe('constantes', () => {
    it('should expose the table of contents configuration', () => {
      expect(TOC_OBJ).toEqual({
        title: 'On this page',
        headingSelector: 'h2, h3',
      });
    });

    it('should define a blockquote marker per alert type', () => {
      expect(BlockquoteType).toEqual({
        warning: '> [!WARNING]',
        note: '> [!NOTE]',
        important: '> [!CALLOUT]',
      });
    });

    it('should combine every color list without losing items', () => {
      expect(colorList.length).toBeGreaterThan(0);
      expect(colorList.every((c) => typeof c === 'string')).toBe(true);
    });
  });

  describe('estructura de página', () => {
    it('should include Controls only in foundation stories', () => {
      expect(getPageStructureForFoundationStories()).toHaveLength(5);
      expect(getPageStructureForTemplateStories()).toHaveLength(4);
    });
  });

  describe('getFormatName', () => {
    it('should capitalize the first letter and replace the separator', () => {
      expect(getFormatName('action_menu', '_', ' ')).toBe('Action menu');
    });

    it('should only replace when the separator is a regular expression', () => {
      expect(getFormatName('action-menu', /-/g, ' ')).toBe('action menu');
    });
  });

  describe('generateLabel', () => {
    it('should convert snake_case to a label', () => {
      expect(generateLabel('first_name')).toBe('First name');
    });
  });

  describe('attributes / attributesText', () => {
    it('should format strings, objects and functions differently', () => {
      const resultado = attributes({
        name: 'x',
        size: 4,
        data: { a: 1 },
        click: () => undefined,
      });
      expect(resultado).toContain('name="x"');
      expect(resultado).toContain("[size]='4'");
      expect(resultado).toContain(`[data]='{"a":1}'`);
      expect(resultado).toContain("(click)='click($event)'");
    });

    it('should leave test_text out of the attributes', () => {
      expect(attributes({ test_text: 'hola' })).toBe('');
    });

    it('should return only the test_text value', () => {
      expect(attributesText({ test_text: 'hola', name: 'x' })).toBe('hola');
    });
  });

  describe('getOnEvent', () => {
    it('should use MouseEvent by default', () => {
      const evento = getOnEvent('click', 'onClick');
      expect(evento.type).toBe('MouseEvent');
      expect(evento.event_type).toBe('event: MouseEvent');
      expect(evento.propertyValue).toBe('onClick($event)');
    });

    it('should omit the event parameter for void events', () => {
      const evento = getOnEvent('close', 'onClose', 'void');
      expect(evento.event_type).toBe('');
      expect(evento.propertyValue).toBe('onClose()');
    });

    it('should prefix the handler name when isHandle is true', () => {
      const evento = getOnEvent('click', 'Click', 'MouseEvent', true);
      expect(evento.propertyValue).toBe('handleClick($event)');
      expect(evento.handleExample).toContain('handleClick(event: MouseEvent)');
    });

    it('should include the additional block in the example', () => {
      expect(
        getOnEvent('x', 'x', 'void', false, 'console.log(1)').handleExample,
      ).toContain('console.log(1)');
    });
  });

  describe('getStoryTitle / getStoryLink', () => {
    it('should return the last segment of the title', () => {
      expect(getStoryTitle('Components/Action menu/Item')).toBe('Item');
    });

    it('should build a documentation link with the full title', () => {
      expect(getStoryLink({ title: 'Components/Badge' })).toBe(
        '[Components/Badge](/docs/components-badge--documentation)',
      );
    });

    it('should use only the last segment when showFullLinkName is false', () => {
      expect(
        getStoryLink({ title: 'Components/Badge', showFullLinkName: false }),
      ).toMatch(/^\[Badge\]/);
    });

    it('should prefer the alias, the pre-URL and the anchor', () => {
      expect(
        getStoryLink({
          title: 'Components/Badge',
          alias: 'Ver badge',
          isPreURL: true,
          urlId: 'dom-architecture',
        }),
      ).toBe(
        '[Ver badge](/?path=/docs/components-badge--documentation#dom-architecture)',
      );
    });
  });

  describe('getAccordionDetail', () => {
    it('should wrap title and content in details/summary', () => {
      const html = getAccordionDetail('Título', 'Contenido');
      expect(html).toContain('<summary>Título</summary>');
      expect(html).toContain('>Contenido</div>');
      expect(html).toContain('bmb_doc-accordion--container');
    });
  });

  describe('alertas', () => {
    it('should build a blockquote with type, title and content', () => {
      const alerta = getAlertBlockquote('contenido', {
        title: 'Título',
        blockquoteType: BlockquoteType.note,
      });
      expect(alerta).toContain('> [!NOTE]');
      expect(alerta).toContain('Título');
      expect(alerta).toContain('>contenido');
    });

    it('should wrap the title in bold when isRelevantTitle is true', () => {
      expect(
        getAlertBlockquote('c', {
          title: 'T',
          blockquoteType: BlockquoteType.note,
          isRelevantTitle: true,
        }),
      ).toContain('<b>T</b>');
    });

    it('should add a level 3 heading when isHeader is true', () => {
      expect(
        getAlertBlockquote('c', {
          title: 'T',
          blockquoteType: BlockquoteType.note,
          isHeader: true,
        }),
      ).toContain('###T');
    });

    it('should warn that a property will be removed', () => {
      expect(getDeprecatedDesc({ type: 'property' })).toContain(
        'will be removed in future versions',
      );
      expect(getDeprecatedDesc({ type: 'component' })).not.toContain(
        'will be removed in future versions',
      );
    });

    it('should render the deprecated notice as a warning blockquote', () => {
      const aviso = getDeprecatedDesc({
        type: 'component',
        isBlockquote: true,
      });
      expect(aviso).toContain(BlockquoteType.warning);
      expect(aviso).toContain(RELEVANT_TITLE.deprecated);
    });

    it('should describe TEC particularities by brand', () => {
      expect(getTECParticularitiesMessage('Logo')).toContain('**TEC brand**');
      expect(
        getTECParticularitiesMessage('Logo', { isSpecificRestriction: true }),
      ).toContain('**TEC** and **TECMI** brands');
    });
  });

  describe('descripciones', () => {
    it('should describe a component with its tag', () => {
      expect(getGeneralComponentDescription({ name: 'badge' })).toContain(
        '`bmb-badge` is a',
      );
    });

    it('should write directives without a hyphen', () => {
      expect(
        getGeneralComponentDescription({ name: 'Layout', type: 'directive' }),
      ).toContain('`bmbLayout`');
    });

    it('should include the description section and the general doc link', () => {
      const descripcion = getGeneralDescription('contenido', {
        generalDocLink: 'https://bamboo.tec.mx/x',
      });
      expect(descripcion).toContain('## Description');
      expect(descripcion).toContain('(https://bamboo.tec.mx/x)');
    });

    it('should add the deprecated notice only when requested', () => {
      expect(getGeneralDescription('c', { isDeprecated: true })).toContain(
        'Deprecated',
      );
      expect(getGeneralDescription('c')).not.toContain('Deprecated');
    });

    it('should prefix the restrictions with a blockquote unless told otherwise', () => {
      expect(getSpecialSpecifications('texto')).toContain('>texto');
      expect(
        getSpecialSpecifications('texto', { showAdditionalBlockquote: true }),
      ).not.toContain('>texto');
    });

    it('should build a technical reference with a link to the story', () => {
      expect(getTechnicalOneReference('Components/Badge')).toContain(
        '<li>[Components/Badge](/docs/components-badge--documentation)</li>',
      );
    });
  });

  describe('ejemplos de código', () => {
    it('should include the provider in the providers array', () => {
      expect(getProviderBlockExample('BmbProvider')).toContain(
        'importProvidersFrom([BmbProvider',
      );
    });

    it('should mention the design system title', () => {
      expect(DESIGN_SYSTEM_TITLE).toBe('***Bamboo***');
    });
  });

  describe('helpers complementarios de documentación', () => {
    it('should create contextual descriptions and reusable links', () => {
      expect(getLandingGeneralDesc('Principal')).toContain(
        'Landing - Principal',
      );
      expect(getStandaloneGeneralDesc('Portal')).toContain(
        'Stand alone sites - Portal',
      );
      expect(getGeneralDocDescription('/guia', 'Guía general')).toContain(
        '[Guía general](/guia)',
      );
      expect(getAuxiliaryDescription('Button', 'Icon')).toContain(
        '***Icon*** is the auxiliary',
      );
      expect(getGridGeneratorLink()).toContain(
        '/docs/dev-tools-grid-generator--documentation',
      );
    });

    it('should describe fields and generate foundation guidance', () => {
      expect(
        getFieldDescription('input', 'capture a name', '/fields'),
      ).toContain('validations, error messages');
      expect(getFoundationDescriptions('spacing')).toContain(
        'collection of spacing variables',
      );
      expect(getHelpDescriptionForGeneratingVariables('spacing')).toContain(
        'interactive tool',
      );
    });

    it('should generate architecture and form examples', () => {
      const architecture = getArchitectureSection('<b>item</b>', {
        storyType: 'organism',
        parentArchitecture: [
          { bmbNameLink: 'button', documentationLink: 'Components/Button' },
        ],
      });
      expect(architecture).toContain(
        'Represents the structure of the organism',
      );
      expect(architecture).toContain(
        '[bmb-button - Button - DOM Architecture]',
      );
      expect(getCheckboxOrRadialArchitecture('checkbox')).toContain(
        'bmb_checkbox-box',
      );
      expect(getTypescriptExampleTextBlock('BmbButton')).toContain(
        "from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
      );
      expect(getBasicExampleBlock('BmbButton')).toContain('BmbButton');
      expect(getReactiveFormTitle('BmbInput')).toContain('BmbInput');
      expect(
        getHTMLFormExampleTextBlock('<bmb-input formControlName="name" />'),
      ).toContain('<form [formGroup]="userForm"');
      expect(
        getFormExampleBlock('BmbInput', 'name', '', '<bmb-input />'),
      ).toContain('<bmb-input />');
    });

    it('should render provider and component-variant examples', () => {
      expect(getProviderExample('BmbProvider')).toContain('BmbProvider');
      expect(
        getProviderTypescriptExample('BmbProvider', 'provider detail'),
      ).toContain('provider detail');
      expect(
        getContainerButtonComponentDescription({
          selectorName: 'primary',
          variantName: 'primary',
          componentName: 'BmbContainerButton',
        }),
      ).toContain('BmbContainerButton');
      expect(
        getActionMenuItemComponentDescription({
          selectorName: 'link',
          variantName: 'link',
          componentName: 'BmbActionMenuItem',
        }),
      ).toContain('BmbActionMenuItem');
      expect(getActionMenuAlert()).toContain('#actionMenuItem');
      expect(getOutOfModalUseMessage()).toContain('outside of ***Modal***');
    });

    it('should document typography and CSS variable guidance', () => {
      expect(getTypographyDetail(false)).toContain('Poppins-Light');
      expect(getTypographyDetail()).toContain('Font Sizes');
      expect(
        getVariableDetail(
          'padding',
          'bmb_padding-4',
          'padding',
          'bmb-padding-{padding}',
          '{padding}',
        ),
      ).toContain('class="bmb_padding-4"');
      expect(getVariableAndClassesSizes('padding')).toContain('- xxs: ≈2px');
      expect(
        getSandboxConsiderationsDocumentation('padding', 'Intro', 'Details'),
      ).toContain('### Sandbox');
    });
  });
});
