import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BmbBadgeComponent } from '../../../../ui-angular/src/lib/components/bmb-badge/bmb-badge.component';
import { BmbIconComponent } from '../../../../ui-angular/src/lib/components/bmb-icon/bmb-icon.component';
import { BmbImageComponent } from '../../../../ui-angular/src/lib/components/bmb-image/bmb-image.component';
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

export interface IQaDesignGuideSection {
  id: string;
  step: string;
  title: string;
  html: string;
  image?: { src: string; alt: string; ratio: string };
}

@Component({
  selector: 'bamboo-qa-design-guide',
  standalone: true,
  imports: [
    BmbBadgeComponent,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbCardHeaderComponent,
    BmbDividerComponent,
    BmbIconComponent,
    BmbImageComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleTextComponent,
    BmbTitleComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './qa-design-guide.component.html',
})
export class QaDesignGuideComponent {
  @Input() locale: 'es' | 'en' = 'es';

  get copy() {
    return this.locale === 'en'
      ? {
          title: 'Design QA',
          subtitle: 'Compare a component with its design before publishing',
          introduction:
            'The workflow identifies the Figma reference and its Angular connection, measures the component in local Storybook, and reports differences with screenshots and specific fixes.',
          infoLabel: 'Start without credentials',
          infoAlt: 'Information',
          infoBadge: 'Simulated Figma reference',
          infoText:
            'This example uses a simulated Figma reference and real browser measurements. It demonstrates the workflow; it does not validate a Bamboo component or an authenticated Figma connection.',
          stepLabel: 'Step',
        }
      : {
          title: 'QA de diseño',
          subtitle: 'Compara un componente con su diseño antes de publicar',
          introduction:
            'El flujo identifica la referencia de Figma y su conexión con Angular, mide el componente en Storybook local y entrega hallazgos con capturas y ajustes concretos.',
          infoLabel: 'Empieza sin credenciales',
          infoAlt: 'Información',
          infoBadge: 'Referencia de Figma simulada',
          infoText:
            'El ejemplo usa una referencia Figma simulada y medidas reales del navegador. Muestra el flujo; no valida un componente Bamboo ni una conexión Figma autenticada.',
          stepLabel: 'Paso',
        };
  }

  get sections(): IQaDesignGuideSection[] {
    return this.locale === 'en' ? this.englishSections : this.spanishSections;
  }

  private readonly spanishSections: IQaDesignGuideSection[] = [
    {
      id: 'run-example', step: '1', title: 'Ejecuta el ejemplo',
      html: `<p>Abre una terminal en la raíz de <code>tec-design-system-ng</code>, con dependencias instaladas y Node.js 24. Ejecuta:</p><pre><code>npm exec nx run qa-design:smoke -- --keep-report</code></pre><p>No necesitas token de Figma ni iniciar Storybook de Bamboo para esta prueba. Usa un navegador sin ventana y un servidor temporal. Si falta navegador, instala Chromium:</p><pre><code>npm exec playwright install chromium</code></pre><p>También puedes indicar un ejecutable de Chrome o Edge con <code>DESIGN_AUDIT_CHROME_PATH</code>.</p>`,
    },
    {
      id: 'what-it-compares', step: '2', title: 'Mira qué compara',
      html: `<p>La referencia espera un fondo azul y el ejemplo renderiza uno rojo. QA lee el color del DOM: esperado <code>rgb(0, 0, 255)</code>, encontrado <code>rgb(255, 0, 0)</code>.</p><p>La ejecución verifica tres escenarios:</p><pre><code>Offline smoke differences: OK (exit 1).<br>Offline smoke clean: OK (exit 0).<br>Offline smoke gallery: OK (exit 2).</code></pre><table><thead><tr><th>Escenario</th><th>Qué comprueba</th></tr></thead><tbody><tr><td>Fondo diferente</td><td>Encuentra una diferencia medible y genera el PDF</td></tr><tr><td>Coincidencia</td><td>No encuentra diferencias en propiedades revisadas y no genera PDF</td></tr><tr><td>Galería ambigua</td><td>Deja el caso pendiente; no fuerza una asociación ni lo aprueba</td></tr></tbody></table><p>La tarea <code>qa-design:smoke</code> termina correctamente si los tres escenarios se comportan como se espera. El primer <code>exit 1</code> no indica que haya fallado.</p>`,
      image: { src: '/examples/qa/comparacion.png', alt: 'Reporte de demostración: referencia azul a la izquierda y componente rojo a la derecha. La referencia Figma es simulada.', ratio: '890 / 330' },
    },
    {
      id: 'open-result', step: '3', title: 'Abre el resultado final',
      html: `<p>El comando indica la carpeta creada:</p><pre><code>outputs/qa-demo/&lt;fecha&gt;/<br>  Demostracion_QA.pdf<br>  resultado.json</code></pre><p>El PDF contiene capturas lado a lado, ubicación numerada del hallazgo, propiedad, valor esperado y encontrado, y ajuste recomendado.</p><p><a href="/examples/qa/ejemplo-qa.pdf">Descargar el PDF de ejemplo</a>. Es una demostración con referencia simulada.</p><p>Este extracto de <code>resultado.json</code> muestra un hallazgo sin rutas personales ni información de acceso:</p><pre><code>{<br>  "status": "diferencias",<br>  "findings": 1,<br>  "cases": [{ "evidence": [{ "layer": "QA fixture", "property": "backgroundColor", "expected": "rgb(0, 0, 255)", "actual": "rgb(255, 0, 0)" }] }<br>}</code></pre><p>En el archivo completo, <code>evidence</code> está dentro de cada caso. Es un extracto, no el esquema completo.</p>`,
      image: { src: '/examples/qa/resultado.png', alt: 'Hallazgo que recomienda cambiar el fondo del componente de rojo a azul.', ratio: '890 / 400' },
    },
    {
      id: 'review-component', step: '4', title: 'Úsalo con tu componente',
      html: `<p>Para una auditoría real necesitas el <strong>enlace del nodo de Figma</strong> y la implementación local. El agente debe poder consultar Figma MCP y leer el DOM; para generar el PDF desde terminal también necesitas un token REST independiente.</p><h3>Prepara Storybook local</h3><pre><code>npm run storybook:angular</code></pre><p>Mantén el proceso activo en otra terminal y espera a que compile. El puerto de Angular es <code>4400</code>. Comprueba que abra la historia. Si faltan tipos o exports de <code>_shared</code>, ejecuta <code>npm exec nx run ui-angular:sync-shared</code> por separado y reinicia.</p><h3>Pide la revisión al agente</h3><pre><code>Lee skills/qa-design/SKILL.md y audita este componente de Figma:<br>&lt;enlace con node-id&gt;.<br>Compáralo contra el Storybook local de este repositorio.<br>Consulta Figma MCP y Code Connect; entrega hallazgos y cobertura pendiente.</code></pre><p>El agente identifica la historia y sus variantes, registra estado, tema y viewport, y compara valores con evidencia. Para permitir cambios, añade: <strong>“Corrige las diferencias y vuelve a verificar”.</strong></p><h3>Genera el reporte desde terminal</h3><p>Configura <code>FIGMA_ACCESS_TOKEN</code> de forma privada en el entorno o <code>.env</code>, con permiso de lectura y acceso al archivo. No pegues secretos en comandos ni en el PR. La autorización del MCP no se transfiere al proceso Node.</p><pre><code>npm exec nx run qa-design:plan -- --figma="&lt;enlace con node-id&gt;"<br>npm exec nx run qa-design:audit -- --figma="&lt;enlace con node-id&gt;" --storybook="http://localhost:4400/?path=/story/&lt;id-real&gt;"</code></pre><p>Para encontrar historias consulta <code>http://localhost:4400/index.json</code>. <code>plan</code> lee mappings locales; <code>audit</code> usa REST y Playwright y requiere una historia individual. Las galerías sin asociación segura quedan pendientes. Conserva <code>args</code> y <code>globals</code> al copiar la URL de Storybook.</p>`,
    },
    {
      id: 'interpret-audit', step: '5', title: 'Interpreta una auditoría real',
      html: `<p>Los archivos quedan en <code>dist/design-audit/&lt;fecha&gt;/</code>: <code>summary.json</code> y, si hay diferencias con capturas, <code>reporte.pdf</code>.</p><table><thead><tr><th>Salida</th><th>Significado</th></tr></thead><tbody><tr><td><code>0</code></td><td>Sin diferencias en propiedades medidas ni pendientes registrados</td></tr><tr><td><code>1</code></td><td>Diferencias medidas; revisa las recomendaciones</td></tr><tr><td><code>2</code></td><td>Error, bloqueo o cobertura parcial</td></tr></tbody></table><p>Se comparan tamaño y peso tipográfico, colores compatibles, padding y separaciones/márgenes medidos. Quedan fuera familia tipográfica, dimensiones, line-height, radios, sombras, opacidad y grosor del borde. No certifica funcionalidad ni accesibilidad. <strong>Sin diferencias no significa cobertura completa:</strong> revisa qué estados, propiedades y capas pudieron medirse.</p><p>Si no se genera PDF, consulta el resumen: puede no haber diferencias o puede haber fallado la medición. Un bloqueo previo puede no generar archivos.</p>`,
    },
    {
      id: 'troubleshooting', step: '6', title: 'Resuelve problemas frecuentes',
      html: `<table><thead><tr><th>Problema</th><th>Qué revisar</th></tr></thead><tbody><tr><td>Falta navegador</td><td>Instala Chromium o configura <code>DESIGN_AUDIT_CHROME_PATH</code></td></tr><tr><td>No aparecen herramientas Figma</td><td>Conexión y autorización del cliente MCP</td></tr><tr><td>Falta el token</td><td>Configuración privada de <code>FIGMA_ACCESS_TOKEN</code> para REST</td></tr><tr><td><code>ENOTFOUND</code></td><td>DNS y conectividad; no demuestra que el token sea inválido</td></tr><tr><td>Storybook no responde</td><td>Proceso activo, compilación y puerto del checkout</td></tr><tr><td>Galería pendiente</td><td>Asociación de cada instancia con su variante y estado</td></tr></tbody></table><p>Consulta <code>docs/QA_AGENT.md</code> y <a href="/guides/branches-and-pr-workflows/">el flujo de ramas y PR</a>.</p>`,
    },
  ];

  private readonly englishSections: IQaDesignGuideSection[] = [
    {
      id: 'run-example', step: '1', title: 'Run the example',
      html: `<p>Open a terminal at the root of <code>tec-design-system-ng</code>, with dependencies installed and Node.js 24. Run:</p><pre><code>npm exec nx run qa-design:smoke -- --keep-report</code></pre><p>No Figma token or running Bamboo Storybook is required. The command uses a headless browser and a temporary story server. Install Chromium if needed:</p><pre><code>npm exec playwright install chromium</code></pre><p>Alternatively, set <code>DESIGN_AUDIT_CHROME_PATH</code> to Chrome or Edge.</p>`,
    },
    {
      id: 'what-it-compares', step: '2', title: 'See what it compares',
      html: `<p>The reference expects blue; the example renders red. QA reads the DOM color: expected <code>rgb(0, 0, 255)</code>, actual <code>rgb(255, 0, 0)</code>.</p><p>The example verifies three scenarios:</p><pre><code>Offline smoke differences: OK (exit 1).<br>Offline smoke clean: OK (exit 0).<br>Offline smoke gallery: OK (exit 2).</code></pre><table><thead><tr><th>Scenario</th><th>Verification</th></tr></thead><tbody><tr><td>Different background</td><td>Finds a measurable difference and generates a PDF</td></tr><tr><td>Matching component</td><td>No measured differences; no PDF</td></tr><tr><td>Ambiguous gallery</td><td>Leaves the case pending without forcing a match</td></tr></tbody></table><p>The task succeeds when all three scenarios behave as expected. The first <code>exit 1</code> is not a failed smoke test.</p>`,
      image: { src: '/examples/qa/comparacion.png', alt: 'Sample report: blue reference on the left and red component on the right. Figma is simulated.', ratio: '890 / 330' },
    },
    {
      id: 'open-result', step: '3', title: 'Open the final output',
      html: `<p>The command prints the output directory:</p><pre><code>outputs/qa-demo/&lt;timestamp&gt;/<br>  Demostracion_QA.pdf<br>  resultado.json</code></pre><p>The PDF contains side-by-side screenshots, numbered findings, the property, expected and actual values, and a recommended fix.</p><p><a href="/examples/qa/ejemplo-qa.pdf">Download the sample PDF</a>. It uses a simulated reference.</p><p>This <code>resultado.json</code> excerpt shows a finding without personal paths or access information:</p><pre><code>{<br>  "status": "diferencias",<br>  "findings": 1,<br>  "cases": [{ "evidence": [{ "layer": "QA fixture", "property": "backgroundColor", "expected": "rgb(0, 0, 255)", "actual": "rgb(255, 0, 0)" }] }<br>}</code></pre><p>In the full file, <code>evidence</code> belongs to each case. This is not the complete JSON schema.</p>`,
      image: { src: '/examples/qa/resultado.png', alt: 'Finding recommends changing the component background from red to blue.', ratio: '890 / 400' },
    },
    {
      id: 'review-component', step: '4', title: 'Review your component',
      html: `<p>A real audit requires the <strong>Figma node URL</strong> and local implementation. The agent needs Figma MCP and DOM access; terminal PDF generation also requires a separate REST token.</p><h3>Prepare local Storybook</h3><pre><code>npm run storybook:angular</code></pre><p>Keep it running and wait for compilation. Angular uses port <code>4400</code>. Check that the story opens. If <code>_shared</code> is missing types or exports, run <code>npm exec nx run ui-angular:sync-shared</code> separately and restart.</p><h3>Ask the agent to review it</h3><pre><code>Read skills/qa-design/SKILL.md and audit this Figma component:<br>&lt;URL with node-id&gt;.<br>Compare it with this repository's local Storybook.<br>Read Figma MCP and Code Connect; report findings and pending coverage.</code></pre><p>The agent identifies stories and variants, records state, theme, and viewport, and compares values with evidence. To allow changes, add: <strong>“Fix the differences and verify again.”</strong></p><h3>Generate a report from the terminal</h3><p>Privately configure <code>FIGMA_ACCESS_TOKEN</code> in the environment or <code>.env</code>, with read permission. Do not put secrets in commands or the PR. MCP authorization is not passed to Node.</p><pre><code>npm exec nx run qa-design:plan -- --figma="&lt;Figma URL with node-id&gt;"<br>npm exec nx run qa-design:audit -- --figma="&lt;Figma URL with node-id&gt;" --storybook="http://localhost:4400/?path=/story/&lt;actual-id&gt;"</code></pre><p>Discover stories at <code>http://localhost:4400/index.json</code>. <code>plan</code> reads local mappings; <code>audit</code> uses REST and Playwright and requires one story. Galleries without a safe association stay pending. Preserve <code>args</code> and <code>globals</code> in the Storybook URL.</p>`,
    },
    {
      id: 'interpret-audit', step: '5', title: 'Interpret a real audit',
      html: `<p>A real audit writes <code>summary.json</code> to <code>dist/design-audit/&lt;timestamp&gt;/</code>, plus <code>reporte.pdf</code> when findings have screenshots.</p><table><thead><tr><th>Exit code</th><th>Meaning</th></tr></thead><tbody><tr><td><code>0</code></td><td>No measured differences or pending coverage recorded</td></tr><tr><td><code>1</code></td><td>Measured differences; review recommendations</td></tr><tr><td><code>2</code></td><td>Error, blocker, or partial coverage</td></tr></tbody></table><p>Comparison covers font size and weight, supported colors, padding, and measured gaps/margins. It excludes font family, dimensions, line-height, radii, shadows, opacity, and border thickness. It does not certify functionality or accessibility. <strong>No differences does not mean full coverage:</strong> review measured states, properties, and layers.</p><p>If no PDF is generated, inspect the summary. A blocker before measurement can produce no files.</p>`,
    },
    {
      id: 'troubleshooting', step: '6', title: 'Troubleshooting',
      html: `<table><thead><tr><th>Problem</th><th>Check</th></tr></thead><tbody><tr><td>Missing browser</td><td>Install Chromium or set <code>DESIGN_AUDIT_CHROME_PATH</code></td></tr><tr><td>Figma tools unavailable</td><td>MCP connection and authorization</td></tr><tr><td>Missing token</td><td>Private <code>FIGMA_ACCESS_TOKEN</code> configuration</td></tr><tr><td><code>ENOTFOUND</code></td><td>DNS and connectivity; does not prove an invalid token</td></tr><tr><td>Storybook unreachable</td><td>Running server, compilation, and port</td></tr><tr><td>Pending gallery</td><td>Association of instance, variant, and state</td></tr></tbody></table><p>See <code>docs/QA_AGENT.md</code> and the <a href="/en/guides/branches-and-pr-workflows/">branch and PR workflow</a>.</p>`,
    },
  ];
}
