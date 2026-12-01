---
name: applying-bamboo-quick-view-bento
description: Applies the Bamboo pattern for Quick View Bento. Use it when designing, reviewing, or implementing concise dashboard summaries, service access, news, and expanded quick views on web or mobile.
---

# Applying the Bamboo Pattern for Quick View Bento

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/quick-view-bento/descripcion-general-sXpYOT7k

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for dashboard or summary views that communicate a flow's overall state immediately, using information that can be reduced to essentials without losing clarity.

Do not use it for:
- Executing actions such as approving, rejecting, or editing inside the summary card.
- Content requiring detailed explanation or multiple information levels.
- Information that cannot be summarized without losing critical context.

## Procedure

1. Use a Home card to present the flow name, a clear status, and a short summary. Prioritize information that can be understood in less than 3 seconds.
2. Keep summary-card content fully visible without internal scrolling. Do not place buttons or inputs inside the state-summary card or use it to execute actions; direct people who need to act to the Full Screen view.
3. For service-access scenarios, use the Home card with Interactive icons or Container buttons as documented by the official scenario. For news, use Image or Media card with the Home card.
4. When no relevant activities or history exist, show an Empty State explaining that no information is registered. The official scenario lists Home card, Empty State, and a primary Button; consult it before reconciling this with the page's general prohibition on buttons inside cards.
5. On web, present the Quick View as a panel or expanded view without abandoning the originating screen. Preserve visible main-view context and organize distinct information blocks with the most relevant data at the top.
6. Follow the platform guidance for expanded views: when actions are available, relate them directly to displayed information. The page also prohibits executing actions inside summary cards; do not silently override that rule or treat this inconsistency as permission for arbitrary card controls.
7. On mobile, present the Quick View as a Bottom Sheet or screen-width detail view in one column, prioritizing essential content. The platform guidance permits vertical scrolling when the expanded content exceeds available height and recommends keeping main actions visible when possible; retain the summary card's no-scroll rule.
8. When closing the mobile Quick View, restore the originating screen location and navigation position.
9. Consult current Bamboo documentation for Home card, Image, Media card, Interactive icon, and Container button. Do not invent component properties.

## Avoid

- Approve, Reject, or editing controls inside a state-summary card.
- Internal scrolling or excessive detail in the summary card.
- Burying key status information in secondary content.
- Losing the original screen context when closing the expanded view.
- Hiding inconsistencies between the official page's card rules and scenario or platform guidance.

## Final checklist

Verify that:
- Essential state can be understood in less than 3 seconds.
- State-summary cards contain no buttons, inputs, or internal scrolling.
- Actions lead to the Full Screen view rather than executing in the summary card.
- Service access, news, and Empty State follow the appropriate documented scenario.
- Expanded web and mobile views preserve context and prioritize essential information.
- Any conflict in official guidance is checked against the source rather than resolved with invented requirements.

At the end of an implementation or review, briefly summarize the card's essential information, expanded-view behavior, and any source-guidance conflicts that affect the design.
