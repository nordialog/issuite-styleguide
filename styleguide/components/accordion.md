# Accordion

Principle: an accordion hides secondary content that the user opens now and then; what most users need stays visible.

## Rules

| ID | Rule | Status |
|---|---|---|
| ACC-01 | Use an accordion for secondary content the user opens now and then: advanced settings, extra search criteria, help text, the details of a log entry. Not for content most users need on every visit, not to switch between views of the same thing (tabs, TAB-02), and not as page navigation. | Proposed |
| ACC-02 | Use `<Accordion>`, `<AccordionSummary>` and `<AccordionDetails>` with the theme's defaults: 1px border, `action.hover` background on the summary, chevron at the left that turns down when open. No `elevation`, `expandIcon`, `variant` or `sx` with colours or sizes. As in the production theme. | Proposed |
| ACC-03 | The summary text is `<Typography variant="subtitle2" component="h3">` (level after the card or page title, TYP-04), sentence case (TYP-07). No uppercase, no own font size or weight, no icon in front. | Proposed |
| ACC-04 | Closed by default. Open by default (`defaultExpanded`) only the one section most users need, for example the basic criteria above the advanced ones. | Proposed |
| ACC-05 | Several sections can be open at the same time. Do not close the others when one opens. | Proposed |
| ACC-06 | When the content has a count or a state the user needs to decide whether to open it, show it after the title in `text.secondary` ("Validations · 3 errors"). No other content in the summary. | Proposed |
| ACC-07 | No buttons, links or fields in the summary: the whole summary is the open/close button. Actions go in the details. | Proposed |
| ACC-08 | No accordion inside an accordion. Content that deep gets its own drawer or page. | Proposed |

```jsx
// Right: theme defaults, closed, title as subtitle2, count after the title
<Accordion>
  <AccordionSummary aria-controls="validations-content" id="validations-header">
    <Typography variant="subtitle2" component="h3">Validations</Typography>
    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>3 errors</Typography>
  </AccordionSummary>
  <AccordionDetails id="validations-content">…</AccordionDetails>
</Accordion>

// Wrong: own icon, uppercase caption, own sizes, a button in the summary
<Accordion elevation={0} sx={{ bgcolor: '#fafafa' }}>
  <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ fontSize: '0.9rem' }} />}>
    <Typography sx={{ fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase' }}>Validations</Typography>
    <Button size="small">Add</Button>
  </AccordionSummary>
</Accordion>
```

## Check before PR

- [ ] The content is secondary; what most users need is not hidden
- [ ] No `elevation`, `expandIcon`, `variant` or colour/size `sx`
- [ ] Summary text `subtitle2`, sentence case, nothing interactive in the summary
- [ ] Closed by default, at most one section open by default
- [ ] No accordion inside an accordion
