---
name: applying-bamboo-image-shape
description: Applies the Bamboo pattern for image shape. Use it when designing, reviewing, or implementing images that represent a person's identity or general content, including images in an Image Carousel, on web or mobile.
---

# Applying the Bamboo Pattern for Image Shape

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/forma-de-imagenes/descripcion-general-JIf9dKBS

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern to decide the visual shape of an image based on its content type and context: a person's identity or profile versus general content, resources, illustrations, or information. It also applies to images inside an Image Carousel and to keeping a consistent visual criterion across screens.

Do not use it for:
- Components or templates that already explicitly define their own image shape, size, or specifications.
- Image treatments that are part of a specific behavior documented in another component or pattern.

## Procedure

1. Determine what the image represents: the identity of a person or profile, or general content (resources, illustrations, information).
2. For a person's identity or profile, use the User image component with a circular shape. Use User image exclusively for this case.
3. For general content, use the Image component with a square or rectangular shape.
4. Do not use circular images for general content, resources, products, illustrations, or other non-profile elements, and do not do it for aesthetic reasons alone. The shape must help distinguish user identity from general content.
5. Keep the same shape criterion for images that represent the same type of content within an experience.
6. Size: it may vary with the context. When a component or template already sets a size for Image or User image (for example Digital ID, Header Mobile, or Profile Card), respect that configured dimension. If there is no default size, adapt it to the needs of the experience. Keep the spacing defined by the component, template, or layout.
7. Borders: keep a border radius of 20px on general-use images, consistently across the components where they are used.
8. Images inside an Image Carousel must be shown without rounded borders (straight corners). This is specific to that context and does not change the general rule for general-use images.
9. Accessibility, informative images: include clear, concise, objective alternative text; avoid redundant phrases such as "image of..." when the context already makes it clear; document the alternative text in the Figma handoff notes.
10. Accessibility, decorative images (visual element, background, or pattern that adds no information needed to understand or use the content): mark them explicitly as "Decorativa" in the Figma handoff notes, tell development, and when using `<img>` set an empty attribute `alt=""`. Do not omit the `alt` attribute; it must be present with an empty value so assistive technologies can ignore the image.
11. Platform: the shape and border rules are the same on web and mobile; respect the sizes defined by the components used on each platform.

## Avoid

- Using a circular image for general content for aesthetic reasons.
- Using a square or rectangular image for a profile when the context requires distinguishing it from general content.
- Applying the 20px border radius (or any other) to images inside an Image Carousel.
- Alternating arbitrarily between square and circular images for the same type of content within one experience.
- Changing the size that a component or template already defines for Image or User image.
- Omitting the `alt` attribute on decorative images.

## Final checklist

Verify that:
- Profile or identity images use User image with a circular shape.
- General content uses Image with a square or rectangular shape and a 20px border radius.
- Images in an Image Carousel have straight corners.
- Sizes and spacing defined by components, templates, or layouts are respected.
- Informative images have concise alternative text and decorative images use `alt=""`.
- The same shape criterion is kept for the same content type.

At the end of an implementation or review, briefly summarize which image shapes and components were used and why.
