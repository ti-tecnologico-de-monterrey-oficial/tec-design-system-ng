---
name: applying-bamboo-buttons-textlinks-and-tabs
description: Applies the Bamboo pattern for Buttons, Textlinks, and Tabs. Use it when designing, reviewing, or implementing controls that execute actions, navigate to destinations, or switch between related content.
---

# Applying the Bamboo Pattern for Buttons, Textlinks, and Tabs

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/uso-de-botones-textlinks-y-tabs/descripcion-general-RzpwLawl

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern to select interaction components according to their expected result: performing an action, navigating to a destination, or switching between related content in the current context.

Do not use it for:
- Choosing a component solely to obtain a preferred visual emphasis.
- Treating actions, navigation, and related-content switching as interchangeable.
- Representing sequential process steps with Tabs; use a step pattern such as Stepper instead.

## Procedure

1. Choose a Button when interaction performs an action, changes information, starts a process, or produces an interface result. Examples include saving changes, submitting information, creating or deleting a record, confirming a decision, applying filters, downloading a certificate, or opening a Modal.
2. Choose a Textlink when the main result is navigation to another page, section, destination, or resource, such as requirements, details, documentation, terms, or an external resource. Use it for related information without turning that navigation into a primary action.
3. Choose Tabs for independently consultable groups of related content in the same context, without navigating to another page. Examples include Overview / Requirements / Documents, Personal details / Academic information / History, or List / Calendar.
4. Do not use Buttons only to navigate or Textlinks to execute processes or modify information. In particular, Save changes is an action rather than a link.
5. Do not use Tabs for independent destinations, navigation that leaves the current context, sequential steps, or so many categories that consultation becomes difficult. Use a more suitable navigation structure when needed.
6. Let appearance reinforce function: use Button emphasis levels to prioritize actions, keep Textlinks visually lighter and integrated into page content, and distinguish the active Tab clearly from available options.
7. Write brief, specific labels that anticipate the result or destination, such as Save changes, View history, Check requirements, Download certificate, or Add member.
8. Avoid vague labels such as Accept, Continue, See more, More information, or Click here when context is insufficient. Keep the naming of the same kind of action consistent throughout the experience.
9. Represent the same function consistently within the product, and avoid combining components with equivalent functions in ways that overload the interface.
10. Apply these intent-based distinctions wherever the controls appear. The official page provides no separate web or mobile rules; consult current Button, Textlink, and Tab documentation for their supported platform behavior rather than inventing additional requirements or properties.

## Avoid

- Styling an action as a Textlink merely to reduce emphasis.
- Using a Button solely because navigation should look more prominent.
- Using Tabs as links to unrelated destinations or as sequential steps.
- Overloading Tabs with excessive categories.
- Relying on appearance alone or vague labels to explain an interaction.
- Representing equivalent functions inconsistently.

## Final checklist

Verify that:
- Buttons execute actions.
- Textlinks navigate to identifiable destinations.
- Tabs switch between related, independent content groups without leaving context.
- Visual hierarchy reinforces rather than changes component meaning.
- Labels are brief, specific, and consistent.
- Sequential processes and complex navigation use more appropriate patterns.

At the end of an implementation or review, briefly summarize why each interaction uses a Button, Textlink, or Tab and how its label communicates the expected result.
