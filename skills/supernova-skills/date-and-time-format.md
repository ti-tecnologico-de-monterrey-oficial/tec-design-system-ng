---
name: applying-bamboo-date-and-time-format
description: Applies the Bamboo pattern for date and time formats. Use it when designing, reviewing, or implementing dates, time values, or date ranges in forms, filters, tables, notifications, or content on web or mobile.
---

# Applying the Bamboo Pattern for Date and Time Format

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/formato-para-fechas-y-hora/descripcion-general-UlBz3lr0

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern wherever dates or times are displayed or captured: registration forms, search filters, tables with multiple records, and date inputs in capture fields.

Do not use it for:
- Dates that add no value to understanding the content.
- Internal technical data not visible to the person.
- Components that already manage the standardized date format automatically.

## Procedure

1. Always use the date format defined by Bamboo; consult the official UX Writing guidelines when in doubt.
2. Use the standard format DD/MM/AAAA (for example 07/05/2026) for data capture, registration forms, search filters, tables with multiple records, and date inputs.
3. Use the relative format for recent activity, news or activity feeds, system notifications, comments and posts, and recent change history. Rules:
   - Less than 1 hour: "Hace X minutos".
   - Between 1 and 24 hours: "Hace X horas".
   - Yesterday: "Ayer a las HH:MM".
   - Today: "Hoy a las HH:MM".
   - Between 2 and 7 days: "Hace X días".
   - More than 7 days: use the standard format DD/MM/AAAA.
4. Use a date range format for academic periods, multi-day events, temporal reports, and range filters. Examples from the page: "Del 15 de enero al 20 de mayo de 2026", "15/01/2026 - 20/05/2026", "Ene 15 - May 20, 2026". Keep a consistent structure (start – end).
5. Pick the format by context using this summary:
   - Forms and data capture: DD/MM/AAAA (07/05/2026).
   - Official documents: DD de MMMM de AAAA (7 de mayo de 2026).
   - Agendas and calendars: Día, DD de MMMM de AAAA (Jueves, 7 de mayo de 2026).
   - Recent notifications: Hace X tiempo / Ayer / Hoy (Hace 3 horas, Ayer a las 14:30).
   - Date ranges: DD/MM/AAAA - DD/MM/AAAA (15/01/2026 - 20/05/2026).
   - Files and categorization: MMMM AAAA (Mayo 2026).
   - Formal schedules: HH:MM 24h (14:30).
   - Casual notifications: HH:MM AM/PM (2:30 PM).
4. Keep the same date format throughout the whole flow and never mix formats within a single view.
5. Show dates with Bamboo components: Text (dates in general content), Metadata inline (dates as secondary information), Date input (selecting dates under a defined format), Text input, and Cards / lists (containers where dates are part of the content). In flows, present start, end, and validity dates clearly and aligned with UX Writing guidelines, using Text, Labels, and date inputs where applicable.
6. Web: keep the same date and time format in every view of the product; adjust the level of detail to the context, showing only what the task needs; visually align date and time values in tables and lists; when space is limited, use abbreviated formats without changing the order defined by the Design System.
7. Mobile: use formats that are easy to read on small screens, prioritizing the most relevant information; avoid unnecessary line breaks that hurt legibility; keep the same format as the web version; when space is tight, use the abbreviated formats defined by the Design System without losing clarity or context.

## Avoid

- Using different date formats on the same screen (for example "12/03/24" and "Marzo 12, 2024").
- Mixing formats within a flow or view.
- Using inconsistent structures for date ranges.
- Changing the order of date parts when abbreviating.
- Applying this pattern to components that already manage the standardized format.

## Final checklist

Verify that:
- The format matches the context according to the Bamboo summary table.
- The same format is used across the whole flow and view.
- Relative dates follow the time thresholds and switch to DD/MM/AAAA after 7 days.
- Ranges use a consistent start – end structure.
- Dates are aligned in tables and lists, and do not break lines unnecessarily on mobile.
- Web and mobile use the same format.

At the end of an implementation or review, briefly summarize which date and time formats were used and where.
