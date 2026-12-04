# Tabs

Principle: tabs switch between views of the same thing at the same level. A full-width line under the tabs shows where the tab area ends.

## Rules

| ID | Rule | Status |
|---|---|---|
| TAB-01 | Tabs always have a full-width divider line underneath: wrap `<Tabs>` in a `Box` with `borderBottom: 1, borderColor: 'divider'`. The line runs the full width of the area, not only under the tabs. As in production. | Adopted |
| TAB-02 | Use tabs for parallel views of the same object or list (Active / Inactive, Overview / Registers / Readings). Not for steps in a process (use a stepper), not for navigation to other pages, and not to hide a single short section. | Proposed |
| TAB-03 | At most five horizontal tabs. More than that: rethink the structure, or use vertical tabs on a detail page (TAB-04). | Proposed |
| TAB-04 | Horizontal tabs are the default. Vertical tabs (`orientation="vertical"`) only on a detail page with many sections, at the left, with the divider on the right (`borderRight: 1, borderColor: 'divider'`). | Proposed |
| TAB-05 | The selected tab is in the URL (`?tab=registers`), so a link, reload and the Back button open the same tab. | Proposed |
| TAB-06 | Tabs sit directly above the content they switch, below the page title and breadcrumbs. Not inside a card header. | Proposed |
| TAB-07 | Tab labels are one or two words, nouns, no icons. A count may follow in the label: "Inactive (3)". | Proposed |
| TAB-08 | Use the theme's `Tabs`/`Tab` unchanged: no custom colours, indicator or font size in `sx`. | Adopted |
| TAB-09 | Tabs switch between **different content**: another kind of object, another table, another view (Cases / Tasks, Outages / Timeline). When the choices are only variants or subsets of the same list (Ongoing / FASIT, My cases / All), use the segmented quick filter in the DataGrid toolbar instead (DG-18), or in the card header (CRD-24). | Adopted |

```jsx
// Right: full-width divider, selected tab in the URL
const [params, setParams] = useSearchParams();
const tab = params.get('tab') ?? 'active';

<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
  <Tabs value={tab} onChange={(e, v) => setParams({ tab: v })} aria-label="Metering points">
    <Tab label="Active" value="active" />
    <Tab label="Inactive" value="inactive" />
  </Tabs>
</Box>
<Box sx={{ pt: 2 }}>{tab === 'active' ? <ActiveGrid /> : <InactiveGrid />}</Box>

// Right: vertical tabs on a detail page
<Box sx={{ display: 'flex', gap: 3 }}>
  <Tabs orientation="vertical" value={tab} onChange={onChange} sx={{ borderRight: 1, borderColor: 'divider', flexShrink: 0 }}>
    <Tab label="Overview" value="overview" />
    <Tab label="Registers" value="registers" />
    <Tab label="Readings" value="readings" />
  </Tabs>
  <Box sx={{ flex: 1, minWidth: 0 }}>{content}</Box>
</Box>

// Wrong: no divider, state only in memory, custom styling, icons, steps as tabs
const [tab, setTab] = useState(0);
<Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ '& .MuiTab-root': { fontSize: 13, color: '#0e6498' } }}>
  <Tab icon={<ListIcon />} label="Step 1: Choose customer" />
  <Tab icon={<EditIcon />} label="Step 2: Enter details" />
</Tabs>
```

## Check before PR

- [ ] `Tabs` wrapped in a `Box` with a full-width `borderBottom` (or `borderRight` for vertical tabs)
- [ ] At most five horizontal tabs
- [ ] Selected tab in the URL
- [ ] Short noun labels, no icons, no custom styling
