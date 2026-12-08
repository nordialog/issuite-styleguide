# Charts (MUI X Charts)

Principle: every chart uses the same series colours from the theme, so a colour means the same kind of thing across pages.

| ID | Rule | Status |
|---|---|---|
| CHT-01 | Series colours come from the IS Suite chart palette in the theme (`MuiChartsDataProvider.defaultProps.colors` in `theme/theme.ts`, values in `tokens.json` → `chart.palette`). The same eight colours in light and dark mode, in this order. Do not set `colors` on a chart or `color` on a series with your own hex values. | Adopted |
| CHT-02 | When each series has its own chart (one chart per sensor or measure), give series number *i* palette colour number *i*, so the charts on one page are told apart. Take the colour from the palette (`theme.components.MuiChartsDataProvider.defaultProps.colors[i]`), never a new hex value. | Adopted |
| CHT-03 | Status and thresholds (OK, warning, error) use the semantic theme colours (`success.main`, `warning.main`, `error.main`), not the series palette. | Proposed |

```jsx
// Right: colours from the theme
<LineChart series={[{ data, label: 'AE Down' }]} xAxis={[{ data: times, scaleType: 'time' }]} height={400} />

// Right: one chart per series, colour i from the palette (CHT-02)
const palette = useTheme().components.MuiChartsDataProvider.defaultProps.colors;
<LineChart series={[{ data, label, color: palette[i % palette.length] }]} />

// Wrong: own colours
<LineChart colors={['#3355ff', '#ff9900']} series={series} />
```

## Check before PR

- [ ] No `colors` prop and no hex `color` on series; colours come from the theme palette
- [ ] One chart per series: colour *i* from the palette
- [ ] Status colours use `success`, `warning`, `error`
