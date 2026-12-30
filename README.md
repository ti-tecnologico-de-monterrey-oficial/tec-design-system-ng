![Bamboo](https://studio-assets.supernova.io/design-systems/74407/a2f82e86-1d59-4c28-8212-6e724b560249.png)

# Design System oficial del Tecnológico de Monterrey

Descubre cómo nuestro Design System no solo da forma a la estética, sino que también impulsa la consistencia en cada rincón de nuestro diseño, proporcionando una base sólida para construir experiencias memorables y coherentes. Únete a nosotros en este viaje donde la creatividad, coherencia y elegancia se encuentran para dar vida a un mundo visualmente armonioso y funcionalmente fluido.

---

# Release Notes - Sistema de Diseño TEC

## 🚀 Nuevos componentes, mejoras de estabilidad y documentación más clara 🎉 - v1.6.4
Esta versión se enfocó en enriquecer la librería con nuevos componentes de la línea Bamboo, corregir el proceso de compilación y modernizar la base del código para mayor estabilidad. Gracias al trabajo conjunto del equipo, las personas que integran el design system en sus proyectos obtienen componentes más completos y una experiencia de documentación más confiable.

---

**Decimos adiós al soporte para Angular 18 y 19 y sumamos soporte oficial para Angular 21 y 22. Asimismo, toda la librería ahora toma como base Angular 20.**

---

### 🆕 Nuevas Funcionalidades

- Se incorporaron nuevos componentes Bamboo: animación del logo Mitec y contador de notificaciones, ampliando las opciones visuales disponibles.

- Se sumaron los componentes BmbCard y BmbGradeValue para presentar información y calificaciones de forma más clara.

- Nuevas guías de migración hacia Turborepo y Vite en Integraciones, facilitando la adopción del sistema en distintos entornos de proyecto.

### ✅ Problemas Resueltos

- Se corrigió el proceso de compilación (build) que afectaba la disponibilidad de la librería.

- Se resolvieron distintos problemas detectados en los nuevos componentes Bamboo, asegurando su correcto funcionamiento.

### ⚡ Optimizaciones

- Modernización del sistema de inyección de dependencias, mejorando la estabilidad y facilidad de mantenimiento de los componentes.

- Migración de las pruebas automáticas a jest.spyOn, aumentando la confiabilidad de las validaciones internas.

### 📘 Mejoras Documentación

- Ajustes en los estilos del contenido de la documentación para mejorar su legibilidad

- Se incorporaron estilos de Bamboo en Storybook, ofreciendo una experiencia de documentación más consistente (#1244)

_Esta versión es el resultado del esfuerzo colaborativo del equipo de diseño y desarrollo, trabajando para ofrecer experiencias digitales de calidad para toda la comunidad._

---

Puedes ver todos los componentes aqui: [Bamboo](https://develop--65c3b4d1f966b98bb1f4e774.chromatic.com/?path=/docs/getting-started--documentation)

---

## Recursos

### Laboratorio Bamboo en Angular

`angular-app` separa el [inicio del laboratorio](https://www.figma.com/design/P5lj8olttOndgYGfH9gHYg/Laboratorio-PPRD?node-id=119-11050) en `/` y el [diseño de resultados de búsqueda](https://www.figma.com/design/P5lj8olttOndgYGfH9gHYg/Laboratorio-PPRD?node-id=119-11052) en `/buscar`, usando componentes y directivas de `ui-angular`, sin controles ni estilos personalizados. Ejecuta `npm run dev:angular` y abre el inicio de la aplicación.

El inicio presenta la introducción, las categorías y los ejemplos Observa, Compara, Practica y Consulta. Componentes y Plantillas muestran etiquetas «Próximamente»; sus páginas siguen disponibles desde la sidebar. Consulta abre la búsqueda y sustituye el ejemplo destacado de Button. El buscador abre `/buscar?q=...`; `/buscar` sin parámetros muestra los cinco componentes de Button de la referencia. Las nuevas búsquedas consultan componentes y ejemplos publicados del catálogo; al limpiar el campo se muestran todos los recursos en la página de búsqueda. Los enlaces reutilizan demos locales y la documentación de Storybook. La cabecera comparte la marca Bamboo Lab, búsqueda con etiqueta accesible mediante la utilidad existente de CDK y control de tema persistente. La sidebar conserva su comportamiento nativo de expansión con hover o foco; no se fuerza la apertura permanente del diseño. Las rutas `/buscar/:query`, de ejemplos, dashboard y reserva de salas se mantienen.

Las cuatro categorías tienen su índice en `/catalogo/componentes`, `/catalogo/organismos`, `/catalogo/plantillas` y `/catalogo/patrones`, accesible desde el inicio y el menú lateral. Organismos y Patrones comparten la misma estructura de título, acordeones Bamboo y enlaces a sus recursos. Organismos presenta Calendario y Centro de notificaciones. El primer grupo se abre inicialmente y cada categoría conserva su propia expansión al navegar entre índices. Se mantienen los enlaces locales y la apertura de documentación externa en otra pestaña. Componentes se implementará después y muestra «Próximamente», reutilizando la composición de Plantillas sin listar recursos, incluso si recibe una consulta. La búsqueda global conserva su composición de resultados y los cinco componentes de Button disponibles.

El [índice de patrones](https://www.figma.com/design/P5lj8olttOndgYGfH9gHYg/Laboratorio-PPRD?node-id=119-11059) incorpora la cabecera «Detalle del componente: Tablas», el subtítulo «Índice de patrones», acordeones Bamboo y un enlace de regreso al inicio. Tablas se abre inicialmente con «Alineación de contenido de tablas» y «Acciones secundarias en tablas»; este segundo enlace abre su propia ficha. Los demás patrones publicados se conservan en sus grupos.

La [ficha de alineación de tablas](https://www.figma.com/design/P5lj8olttOndgYGfH9gHYg/Laboratorio-PPRD?node-id=119-11054) vive en `/patrones/alineacion-contenido-tablas`. Reutiliza tablas, tarjetas, badges, checkbox, input y botones de `ui-angular`: vista previa junto al editor en escritorio, guía de uso debajo, comparación recomendada/incorrecta y pregunta de práctica. En móvil, la vista previa precede al editor y la guía. La edición y el restablecimiento del primer importe son locales, conservan los identificadores y la selección, y validan importes no negativos de hasta dos decimales. La descarga entrega un archivo de texto con los datos y las fuentes de la página; las tablas mantienen su desplazamiento horizontal nativo en móvil. Se conservan encabezados semánticos, nombres de controles y navegación por teclado. No se crean componentes de controles ni estilos personalizados.

La [ficha de acciones secundarias en tablas](https://www.figma.com/design/P5lj8olttOndgYGfH9gHYg/Laboratorio-PPRD?node-id=119-11056) vive en `/patrones/acciones-secundarias-tablas`. Muestra acciones visibles (botones de icono con tooltip y nombre accesible por documento), acciones agrupadas con el menú desplegable de `ui-angular`, edición local del nombre, guía de uso y comparación recomendada/incorrecta. Los demás patrones conservan su ficha anterior.

Maximiza la influencia de tus proyectos al ajustarlos ágil y eficientemente a las necesidades de todas las personas.

Exploraremos minuciosamente cada componente, utilizando ejemplos concretos del diseño de productos para aplicación y web. El propósito es brindarte una guía visual detallada que te permita iniciar con éxito la creación de tus propios desarrollos.

| Diseñadores                                                                                                              | Desarrolladores                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| ![Diseñadores](https://studio-assets.supernova.io/design-systems/74407/3883cf69-c8c2-4c8d-9991-f413c5589a91.png)         | ![Desarrolladores](https://studio-assets.supernova.io/design-systems/74407/292a0cb0-3f8c-4e07-82c0-95acbb6919fb.png)               |
| Encuentra todas los componentes de diseño en Figma:                                                                      | Encuentra ejemplos de componentes y accede a la librería en Github:                                                                |
| [Figma](https://www.figma.com/file/LYk8AJb5RjQhRfPmRIdEQ9/Bamboo-Design-System?type=design&node-id=191-2353&mode=design) | [Github](https://github.com/ti-tecnologico-de-monterrey-oficial/tec-design-system-ng/)                                             |
| [Guía de uso de recursos.](https://bamboo.tec.mx/latest/recursos/recursos-ui-ux-56ET5g5G)                                | **Angular** [Guía de instalación de Bamboo.](https://bamboo.tec.mx/latest/recursos/angular-guia-de-instalacion-de-bamboo-W3qVyi3x) |
|                                                                                                                          | **Ionic** [Guía de instalación de Bamboo.](https://bamboo.tec.mx/latest/recursos/ionic-guia-de-instalacion-de-bamboo-ReyuzhoX)     |

## Herramientas que utilizamos

En Bamboo Design System, utilizamos una variedad de herramientas en nuestro ecosistema para optimizar nuestro trabajo.

Para el diseño, Figma es nuestra elección preferida.

Para la documentación y la publicación, confiamos en Supernova.

Github es nuestro repositorio de elección para gestionar nuestros proyectos.

![Herramientas](https://studio-assets.supernova.io/design-systems/74407/35a31c92-3d2f-4a75-bab5-bd88793132e1.png)

## ¿Necesitas ayuda?

Te ofrecemos asistencia para cualquier necesidad de diseño que tengas, ya sea para crear un componente, definir un patrón o documentar un proceso. Nuestro equipo de Design System está listo para ayudarte. ¡Contáctanos!

> Actualizamos las herramientas periódicamente. Encuentra las últimas novedades aquí.
