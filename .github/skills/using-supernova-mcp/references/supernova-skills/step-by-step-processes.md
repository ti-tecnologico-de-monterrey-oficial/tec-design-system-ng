---
name: applying-bamboo-step-by-step-processes
description: Applies the Bamboo pattern for step-by-step processes. Use it when designing, reviewing, or implementing dependent sequential tasks, progress indicators, saved progress, and exit confirmations on web or mobile.
---

# Applying the Bamboo Pattern for Step-by-Step Processes

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/procesos-por-pasos/descripcion-general-iJRx6n0c

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for tasks with dependent steps in a strict logical order, particularly processes exceeding 5 steps that need guidance to reduce errors or abandonment.

Do not use it for:
- Simple tasks that fit on one screen.
- Independent steps without dependencies.
- Sections that require unrestricted, non-sequential access.

## Procedure

1. Divide the process into manageable, logically ordered steps. For more than 5 steps, organize them into clear sections and give each step a distinct, descriptive title.
2. Keep a Step progress bar visible throughout the process, except on the final confirmation page. Provide controlled Back and Continue navigation using Bamboo Buttons.
3. Automatically save progress at each step when the product supports it, and retain entered information when moving backward or forward. Never claim that progress is saved when the product lacks that capability.
4. Prevent advancement until required fields in the current step are complete. Show validation errors within that step rather than moving the user forward.
5. If the person attempts to leave without save support, show a confirmation Modal explicitly warning that progress will be lost. Offer leaving and losing changes, continuing the process, and closing the Modal to stay on the current step.
6. If the product can preserve progress, show an exit-confirmation Modal explaining that the process is incomplete and can be resumed later. Offer saving and exiting, discarding changes, and closing the Modal to continue.
7. After all steps are complete, show a confirmation page with a clear next action rather than continuing to display the progress indicator.
8. On web, show all steps with a stable flow and clear distinctions between current, completed, and pending steps. Preserve previously entered data during navigation.
9. On mobile, use one column and prioritize the current step's content. Use a compact indicator showing the current position and remaining steps, keep Continue and Back within the interaction area without unnecessary scrolling, and preserve process state.
10. Use Bamboo Step progress bar, Buttons, and Modal as appropriate, following current documentation without inventing properties.

## Avoid

- Presenting a long, unstructured form without guidance.
- Allowing advancement past incomplete required fields or validation errors.
- Losing entered data when navigating between steps.
- Promising saved progress when persistence is unavailable.
- Letting users leave an unfinished process without the appropriate explanation and choices.

## Final checklist

Verify that:
- Steps follow their dependencies and processes exceeding 5 steps have clear sections.
- Progress remains visible until the confirmation page.
- Required fields and errors control forward navigation.
- Persistence and exit messages accurately reflect product capabilities.
- Completion communicates success and the next action.
- Web shows the complete flow and mobile uses a compact, single-column presentation.

At the end of an implementation or review, briefly summarize the step structure, progress persistence, and behavior when leaving or completing the process.
