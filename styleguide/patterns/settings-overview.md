# Pattern: settings overview (PAT-6, proposed)

Use for the Admin page that leads to all settings pages. Replaces a menu or dropdown that keeps growing.

1. One card per domain (Case management, Metering point, Users and access, Pricing and billing, System …). Card title `h4` (CRD-11), with a divider between the title and the list (CRD-13: the list of links counts as a list).
2. In the card: a list of links to the domain's settings pages. Each link has one line of description below it in `bodySmall`/`text.secondary`.
3. The link is the setting's name (`Link`, `underline="hover"`). The whole card is not clickable (CRD-23).
4. Cards in a grid that fills the width (`repeat(auto-fill, minmax(18rem, 1fr))`), `gap: 2` (CRD-15). Cards in the same row have equal height (CRD-14).
5. No page title: the breadcrumbs name the page (TYP-05). One search field above the cards, on the left (`TextField` with label "Search" and a search icon). It matches setting names, descriptions and domain names; a match on the domain shows the whole card. Cards without matches are hidden; with no matches at all, one line in `text.secondary`: "No settings match the search." No tabs or filter chips.
6. A user sees only the domains and settings they have access to. A card with no links is hidden.

```jsx
<Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(18rem, 1fr))', gap: 2 }}>
  {domains.map((d) => (
    <Box component="section" key={d.id} sx={cardSx}>
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h4" component="h2">{d.name}</Typography>
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, px: 2, py: 1 }}>
        {d.items.map((s) => (
          <Box component="li" key={s.id} sx={{ py: 1 }}>
            <Link href={s.href} underline="hover">{s.label}</Link>
            <Typography variant="bodySmall" color="text.secondary">{s.description}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  ))}
</Box>
```

## Check before PR

- [ ] One card per domain, divider under the title, links inside, card itself not clickable
- [ ] Description in `bodySmall`/`text.secondary`, no icons (ICN-03)
- [ ] Only domains and settings the user has access to
- [ ] Search hides cards without matches and shows a line when nothing matches
