---
name: applying-bamboo-text-length-in-components
description: Applies the Bamboo pattern for text length in components. Use it when defining or reviewing the text of Tabs, Breadcrumbs, Card Buttons, Textlinks, or Home Card headers, including dynamic or localized text, on web or mobile.
---

# Applying the Bamboo Pattern for Text Length in Components

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/longitud-de-textos-en-componentes/descripcion-general-WLxt4t9m

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when defining or modifying the text of a Tab, a Breadcrumb item, a Card Button, a Textlink, or the header of a Home Card; when the text is dynamic (names, programs, dates) and may vary in length; or when a team requests more text space in a component.

Do not use it for:
- Error messages, system feedback, or toasts (see Feedback del sistema and Uso de Toast).
- Tooltips, tables, forms, or modals; each has its own pattern.
- Long editorial or informational content.
- Deciding which component to use (action, navigation, or view change); see Uso de Botones, Textlinks y Tabs.

## Procedure

1. When a text does not fit, rewrite it first. Limits are expressed for the text already in Spanish and calculated for the narrowest width where the component appears. "Recommended" is the default; "Maximum" is the absolute ceiling with no exception.
2. Tabs: label of 1–2 words, at most 20 characters recommended and 28 characters maximum (about 3 words). The label is shown complete on a single line. Do not truncate; rewrite it. Only in an extreme localization or dynamic-data case, use an ellipsis at the end with a tooltip on focus and hover. If more than 28 characters are needed to distinguish it from siblings, restructure, use secondary navigation, or a selector.
3. Breadcrumbs: each level on a single line, at most 25 characters recommended (1–3 words) and 40 maximum. If there are too many levels, intermediate ones collapse. If a name exceeds the limit, use an ellipsis at the end, no wrapping, with a tooltip on hover. If names systematically exceed 40 characters, shorten the navigation name.
4. Card buttons: 2 lines recommended, 3 lines maximum. Beyond 3 lines the text is truncated with an ellipsis and a tooltip is activated on hover. If the descriptive text is too large, reconsider it.
5. Home Card headers (small/medium): Title 2 lines recommended and 2 maximum; short description 2 lines recommended and 3 maximum. Title, subtitle, and description allow a 2-line clamp with an ellipsis as a safety net, with an option to expand. Beyond the limit, they are truncated with an ellipsis and a tooltip on hover; if the copy is too long, rewrite it. Related components: Full Expand Icon, Action Menu, Button, Textlink.
6. Account for localization: Spanish and Portuguese usually take more space than English, so text that "just fits" will break when translated.
7. Accessibility: text must not be cut off, overlapped, or reachable only by hover with 200% zoom, increased text spacing, or a screen reader. Prefer clear labels over ambiguous ones ("Continuar", "Ver más").

## Avoid

- Truncating Tab labels instead of rewriting them.
- Exceeding the maximum limits in any component.
- Relying only on hover to recover cut text.
- Text that only just fits in the original language.
- Ambiguous labels such as "Continuar" or "Ver más".
- CSS patches or one-off exceptions to fit long text.

## Final checklist

Verify that:
- Tab labels are ≤ 20 characters (28 maximum) and not truncated.
- Breadcrumb levels are ≤ 25 characters (40 maximum), single line, with a tooltip on overflow.
- Card buttons use 2 lines (3 maximum) and Home Card titles 2 lines, descriptions 2 lines (3 maximum).
- Overflow cases use an ellipsis plus a tooltip, as defined for each component.
- The text still fits after localization and with zoom or increased text spacing.

At the end of an implementation or review, briefly summarize which components' texts were checked and whether any were rewritten or truncated.
