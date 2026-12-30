---
name: applying-bamboo-modal-vs-standalone-page
description: Applies the Bamboo pattern for choosing between a Modal and a standalone page. Use it when deciding how to present a task or interaction based on content volume, complexity, and the need to keep context on web or mobile.
---

# Applying the Bamboo Pattern for Modal vs Standalone Page

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/modal-vs-pagina-independiente/descripcion-general-WT8adoV0

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern to decide whether an interaction is presented in a Modal or on a standalone page, considering the amount and complexity of content, the level of interaction, and the need to keep the person's context.

Use a Modal when:
- The task is brief and bounded.
- Content can be understood and resolved in limited space.
- The person needs the current screen's context visible.
- No navigation between several views is required.
- The task can be completed with few actions and without extensive scrolling.

Use a standalone page when:
- The task requires extensive content or a complex structure.
- There are multiple related sections, steps, or actions.
- Considerable scrolling is needed.
- Additional navigation is required.
- More space is needed for forms, tables, or informational content.
- The task is a complete experience by itself.

Do not use a Modal when the content requires too much scrolling, the task has multiple steps or decisions, navigation between sections is needed, the Modal ends up replicating a page structure, or the reduced space hurts comprehension or interaction.

Do not use a standalone page when the task is brief and easy to solve in the current context, only a confirmation or specific selection is needed, or separating it adds unnecessary navigation.

## Procedure

1. Evaluate not only the amount of content, but also its complexity and interaction.
2. Validate with these questions. Modal: is the task brief and bounded? Does it need to keep the current screen's context? Is the content small? Standalone page: does it need multiple sections? Navigation or several steps? A lot of space to interact? Extensive scrolling? Can it be considered a complete experience?
3. Use a Modal (Modal and Button components) when consulting the origin screen helps to understand or complete the task. The Modal is shown over the current screen and keeps the origin context.
4. Use a standalone page (for example Inner header and Button) when keeping that context stops being relevant and the task needs its own experience, or when it starts requiring multiple steps, sections, or navigation.
5. Never let a Modal become a compressed page inside a window; its content must remain readable and usable without the Modal size limiting interaction.
6. Remember that short content may still need a standalone page if it needs navigation or its own structure, and moderate content may fit a Modal if the task remains bounded.
7. Web: a Modal must keep a clear relationship with the element that triggered it; consider keyboard behavior (opening, navigation, closing); avoid excessive scrolling inside a Modal; on standalone pages, use the experience's own navigation to return to the previous context; on long pages, use a content structure that makes sections easy to navigate and locate.
8. Mobile: consider the reduced space before choosing a Modal, and do not let it hurt reading or interaction; for long or multi-step experiences a standalone page usually organizes content more clearly; interactive elements need adequate touch areas; back navigation must be clear and preserve the experience's context when applicable.

## Avoid

- Using a Modal for tasks with multiple sections, steps, or content that is hard to understand or interact with.
- Using a standalone page for a brief interaction that can be solved from the current screen.
- A Modal that reproduces a page structure.
- Modals requiring excessive scrolling.
- Standalone pages without a clear way back.

## Final checklist

Verify that:
- The choice considers content amount, complexity, interaction, and the need for context.
- Modals are brief, bounded, and keep the origin context.
- Standalone pages are used for multi-section, multi-step, or navigation-heavy tasks.
- Keyboard behavior, touch areas, and back navigation are handled.
- The Modal remains readable and usable at its size, on mobile too.

At the end of an implementation or review, briefly summarize whether a Modal or a standalone page was chosen and why.
