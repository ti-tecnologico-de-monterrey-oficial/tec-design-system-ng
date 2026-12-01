---
name: applying-bamboo-forms
description: Applies the Bamboo pattern for forms. Use it when designing, reviewing, or implementing registration, contact, search/filter, wizard, or edit forms on web or mobile.
---

# Applying the Bamboo Pattern for Forms

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/forms/descripcion-general-FDqTdYSy

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for forms that let people submit information to a server: registration, contact, search/filtering, step-by-step (wizard), and edit/update forms.

Do not use it for:
- Interactions that do not capture information from the person.
- Behavior already fully defined by a specific component's documentation.

## Procedure

1. Order the form in a logical, clear sequence that follows the natural order of the steps.
2. Label every field clearly and use concise phrases to instruct people on how to fill it in. Follow Bamboo's UX Writing guidelines (including Buttons).
3. Minimize fields: ask only for the information needed to complete the form, and do not force redundant data (for example, typing the person's name twice).
4. Accompany error states with instructions to resolve them, stating the concrete information requested.
5. Prefer predefined options (radials, checkboxes, switches) over open text fields.
6. Use concise, clear words in buttons.
7. Respect Bamboo sizes and spacing on web: 24px padding between inputs and 24px side paddings. For a centered form (expanded container), use 256px side paddings, which leaves a form width of 672px. Check the Spacing foundation.
8. Choose components from those recommended: Text input, Radial, Switch, Checkbox, Tags, Input phone number, Date picker range, Dropdown, Dropzone, Text Input with tags, Button (primary, secondary), and Button icon.
9. Adapt to the form type:
   - Registration (account creation, course or event sign-up, profile creation): Text Input, Date Picker, Checkbox, Button. Use real-time validation for passwords or confirmations.
   - Contact (support, general contact, questions, requests): Text Input, Text Area, Checkbox, Button. Use Text Area for long explanations.
   - Search/filter (table search, date filters, category selection): Search input, Date Picker, Button, Dropdown. Use Dropdown to filter among predefined options.
   - Wizard (long requests, administrative processes): all the basic components plus Step Progress Bar. Allow going back to previous steps through buttons.
   - Edit/update (editing a profile, changing personal data): same components as the original form with preloaded data (value). Make clear that changes will be saved (for example "Guardar cambios").
10. Date picker range: do not increase its length beyond the established one; the input size communicates the length of the expected content.
11. Web: organize long forms in sections or groups of related fields; size fields according to the type and expected length of the information; keep labels, help, and validation messages near their field; keep a consistent structure and alignment throughout, even with optional, conditional, or dynamic fields.
12. Mobile: use a single-column layout with 16px padding between inputs; show the keyboard that matches the data type (numeric, email, phone, etc.); prevent the virtual keyboard from hiding the active field by scrolling the content when needed; group long forms in short blocks; keep error and help messages visible next to their field, even after the keyboard appears.

## Avoid

- Vague language or overly technical terminology (see Bamboo UX Writing).
- Asking for redundant data.
- Open text fields where predefined options would work.
- Errors without instructions to resolve them.
- Lengthening the Date picker range beyond its established size.
- Multi-column layouts on mobile.
- Custom spacing that departs from Bamboo values.

## Final checklist

Verify that:
- The order is logical and every field is clearly labeled.
- Only necessary fields are requested.
- Predefined-option components are used where possible.
- Errors include instructions to fix them.
- Spacing is 24px between inputs and sides on web (256px side paddings and 672px width when centered), and 16px between inputs on mobile.
- The form type's recommended components and tips are applied.
- Mobile uses one column, the right keyboard, and keeps the active field and messages visible.

At the end of an implementation or review, briefly summarize the form type, the components used, and the spacing applied.
