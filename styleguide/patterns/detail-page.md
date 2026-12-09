# Pattern: detail page (PAT-2)

Use when one object has so much content that it needs its own page (metering point, case).

1. Breadcrumbs where the last crumb is the object's name/ID (BRC-07).
2. Title `h1` with the object's name. Key facts (status, ID) in `bodyMedium`/`text.secondary` below.
3. Actions: one primary on the right of the title if there is an obvious main action, the rest in a ⋮ menu next to it ([menus](../components/menus.md)).
4. Content in cards ([card](../components/card.md)) with `gap: 2` (SPC-04). Card title `h4`. Tabs only if the content is clearly divided.
5. Display fields as label above value (see [form-fields](../components/form-fields.md#display-fields-read-only)), empty values `–`.
