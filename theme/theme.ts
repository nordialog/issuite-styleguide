// MUI theme for IS Suite, light and dark mode.
// Mirrors the production theme in is-suite-ui (services/master-ui-v3/src/themes: palette.ts, typography.ts
// and the component overrides that are visible on normal pages). Values are documented in
// ../styleguide/tokens.json. Change both together.
//
// Usage (React + MUI 9):
//   import { ThemeProvider, CssBaseline } from '@mui/material';
//   import { makeTheme } from './theme';
//   <ThemeProvider theme={makeTheme('light')}><CssBaseline /><App /></ThemeProvider>
//
// Font: Roboto 400 and 500, e.g. `npm i @fontsource/roboto` and
//   import '@fontsource/roboto/400.css'; import '@fontsource/roboto/500.css';
// MUI X DataGrid styling types (remove this line and MuiDataGrid below if you do not use DataGrid).
import type {} from '@mui/x-data-grid/themeAugmentation';
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-charts/themeAugmentation';
import { createElement } from 'react';
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined';
import { alpha, createTheme, darken, getOverlayAlpha, lighten, type PaletteColor, type Theme } from '@mui/material/styles';

declare module '@mui/material/styles' {
	interface PaletteColor {
		lighter: string;
		darker: string;
	}
	interface SimplePaletteColorOptions {
		lighter?: string;
		darker?: string;
	}
	interface Palette {
		inputBorder: string;
		tableHeader: string;
	}
	interface PaletteOptions {
		inputBorder?: string;
		tableHeader?: string;
	}
	interface TypeBackground {
		card: string;
	}
	interface Theme {
		customShadows: { z1: string };
	}
	interface ThemeOptions {
		customShadows?: { z1: string };
	}
}

// Chart series colours (tokens.json → chart.palette, CHT-01)
export const chartPalette = ['#29688E', '#699B58', '#D99A40', '#8675AD', '#4B9C9C', '#C47856', '#7D8A9E', '#B17A9C'];

export type Mode = 'light' | 'dark';

// Dark palette as in prod (palette.ts): primary #1986c3, error #de1c1c, otherwise MUI's dark defaults.
// Calendar icon in date fields: outlined, 20px, action colour (date-picker.md DTP-02).
const pickerIcon = (props: object) => createElement(CalendarMonthOutlined, { ...props, fontSize: 'small', sx: { color: 'action.active' } });

export function makeTheme(mode: Mode = 'light'): Theme {
	const dark = mode === 'dark';
	const base = createTheme({
		palette: {
			mode,
			primary: dark ? { main: '#1986c3', contrastText: '#000000' } : { main: '#0e6498' },
			secondary: { main: '#3a4f5a' },
			error: { main: dark ? '#de1c1c' : '#aa2828' },
			warning: { main: '#d66e20' },
			info: { main: '#1986c3' },
			success: { main: '#4f8352' },
		},
	});
	const p = base.palette;
	const extend = (c: PaletteColor) => ({
		...c,
		lighter: dark ? darken(c.main, 0.82) : lighten(c.main, 0.9),
		darker: darken(c.main, 0.7),
	});
	const tableHeader = p.action.hover;
	// Card surface: production MainCard is elevation 1 in dark mode, so MUI lays a 5 % white overlay on
	// background.paper (#121212 → #1e1e1e) on a #121212 page. Light mode: white as before.
	const card = dark ? lighten(p.background.paper, getOverlayAlpha(1)) : p.background.paper;
	const z1 = dark
		? '0px 1px 1px rgb(0 0 0 / 14%), 0px 2px 1px rgb(0 0 0 / 12%), 0px 1px 3px rgb(0 0 0 / 20%)'
		: `0px 1px 4px ${alpha(p.common.black, 0.08)}`;

	const t = createTheme(base, {
		customShadows: { z1 },
		palette: {
			primary: extend(p.primary),
			secondary: extend(p.secondary),
			error: extend(p.error),
			warning: extend(p.warning),
			info: extend(p.info),
			success: extend(p.success),
			inputBorder: alpha(dark ? p.common.white : p.common.black, 0.23),
			tableHeader,
			DataGrid: { headerBg: tableHeader },
			background: { card },
		},
		breakpoints: { values: { xs: 0, sm: 768, md: 1024, lg: 1266, xl: 1440 } },
		typography: {
			htmlFontSize: 16,
			fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
			fontSize: 14,
			fontWeightLight: 300,
			fontWeightRegular: 400,
			fontWeightMedium: 500,
			fontWeightBold: 700,
			// Card/panel/drawer title (TYP-06, tokens typography.h4). Rest of the heading scale is not in the theme yet.
			h4: { fontSize: '1rem', lineHeight: 1.5, fontWeight: 500, letterSpacing: 0 },
		},
	});

	const colors = ['primary', 'secondary', 'error', 'success', 'info', 'warning'] as const;
	const focus = (c: (typeof colors)[number]) => ({
		'&:focus-visible': { outline: `2px solid ${t.palette[c].dark}`, outlineOffset: 2 },
	});

	t.components = {
		// Chart series colours: the IS Suite palette, same in light and dark mode (CHT-01)
		MuiChartsDataProvider: { defaultProps: { colors: chartPalette } },
		MuiButtonBase: { defaultProps: { disableRipple: true } },
		MuiButton: {
			defaultProps: { disableElevation: true },
			styleOverrides: {
				root: {
					fontWeight: 400,
					textTransform: 'none',
					variants: colors.flatMap((c) => [
						{ props: { variant: 'contained', color: c }, style: { '&:hover': { backgroundColor: t.palette[c].dark }, ...focus(c) } },
						{ props: { variant: 'outlined', color: c }, style: { borderColor: t.palette[c].main, '&:hover': { color: t.palette[c].dark, backgroundColor: 'transparent', borderColor: t.palette[c].dark }, ...focus(c) } },
						{ props: { variant: 'text', color: c }, style: { '&:hover': { color: t.palette[c].dark, backgroundColor: t.palette[c].lighter }, ...focus(c) } },
					]),
				},
				contained: { '&.Mui-disabled': { backgroundColor: t.palette.action.disabledBackground } },
				outlined: { '&.Mui-disabled': { backgroundColor: t.palette.action.disabledBackground } },
				startIcon: { '&>*:nth-of-type(1)': { fontSize: 'inherit' } },
				endIcon: { '&>*:nth-of-type(1)': { fontSize: 'inherit' } },
			},
		},
		MuiIconButton: { styleOverrides: { root: { borderRadius: 4 } } },
		MuiCheckbox: {
			styleOverrides: {
				root: { borderRadius: 0, color: t.palette.primary.main },
				colorPrimary: {
					'&:hover': { backgroundColor: t.palette.primary.lighter, color: t.palette.primary.main },
					'&.Mui-focusVisible': { outline: `2px solid ${t.palette.primary.dark}`, outlineOffset: -4 },
				},
			},
		},
		MuiSwitch: {
			styleOverrides: {
				track: { opacity: 1, backgroundColor: t.palette.primary.main, boxSizing: 'border-box', '.MuiSwitch-switchBase:not(.Mui-checked) + &': { backgroundColor: t.palette.grey[600] } },
				thumb: { borderRadius: '50%', transition: t.transitions.create(['width'], { duration: 200 }) },
				switchBase: {
					color: t.palette.common.white,
					'&.Mui-checked': { color: t.palette.common.white, '& + .MuiSwitch-track': { opacity: 1 }, '&.Mui-disabled': { color: t.palette.background.paper } },
					'&.Mui-disabled': { color: t.palette.background.paper, '+.MuiSwitch-track': { opacity: 0.3 } },
				},
				root: {
					color: t.palette.text.primary, padding: 0, margin: 8, display: 'flex',
					'& ~ .MuiFormControlLabel-label': { margin: 6 },
					width: 44, height: 22,
					'& .MuiSwitch-switchBase': { padding: 3, '&.Mui-checked': { transform: 'translateX(22px)' } },
					'& .MuiSwitch-thumb': { width: 16, height: 16 },
					'& .MuiSwitch-track': { borderRadius: 16 },
				},
				sizeSmall: {
					width: 28, height: 16,
					'& .MuiSwitch-switchBase': { padding: 3, '&.Mui-checked': { transform: 'translateX(12px)' } },
					'& .MuiSwitch-thumb': { width: 10, height: 10 },
					'& .MuiSwitch-track': { borderRadius: 8 },
				},
			},
		},
		MuiChip: { styleOverrides: { root: { borderRadius: 4, '&:active': { boxShadow: 'none' } } } },
		MuiTooltip: { styleOverrides: { tooltip: { color: t.palette.background.paper } } },
		MuiListItemButton: { styleOverrides: { root: { '&.Mui-selected': { color: t.palette.primary.main, '& .MuiListItemIcon-root': { color: t.palette.primary.main } } } } },
		MuiMenuItem: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize, '& .MuiListItemText-primary': { fontSize: 'inherit' } } } },
		MuiPopover: { styleOverrides: { paper: { boxShadow: z1 } } },
		MuiLink: { defaultProps: { underline: 'hover' } },
		MuiInputBase: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize } } },
		MuiOutlinedInput: {
			styleOverrides: {
				input: { padding: '10.5px 14px 10.5px 12px' },
				notchedOutline: { fontSize: t.typography.body1.fontSize, borderColor: t.palette.inputBorder },
				root: {
					'&:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.palette.primary.light },
					'&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: `1px solid ${t.palette.primary.light}` },
					'&.Mui-error:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.palette.error.light },
					'&.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline': { border: `1px solid ${t.palette.error.light}` },
					'& .MuiInputBase-inputSizeSmall': { padding: '7.5px 8px 7.5px 12px' },
					'& .MuiInputBase-inputMultiline': { padding: 0 },
				},
			},
		},
		// Date fields (MUI X pickers, DTP-*): same border and height as other fields, quiet outlined icon,
		// DD.MM.YYYY and DD.MM.YYYY HH:mm without seconds.
		MuiPickersInputBase: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize } } },
		MuiPickersOutlinedInput: {
			styleOverrides: {
				root: {
					paddingLeft: 12,
					'& .MuiPickersOutlinedInput-notchedOutline': { borderColor: t.palette.inputBorder },
					'&:hover .MuiPickersOutlinedInput-notchedOutline': { borderColor: t.palette.primary.light },
					'&.Mui-focused .MuiPickersOutlinedInput-notchedOutline': { borderWidth: 1, borderColor: t.palette.primary.light },
					'&.Mui-error:hover .MuiPickersOutlinedInput-notchedOutline': { borderColor: t.palette.error.light },
					'&.Mui-error.Mui-focused .MuiPickersOutlinedInput-notchedOutline': { borderWidth: 1, borderColor: t.palette.error.light },
				},
				notchedOutline: { fontSize: t.typography.body1.fontSize },
				sectionsContainer: { padding: '10.5px 0' },
				inputSizeSmall: { '& .MuiPickersSectionList-root': { padding: '7.5px 0' } },
			},
		},
		MuiDatePicker: { defaultProps: { format: 'DD.MM.YYYY', slots: { openPickerIcon: pickerIcon } } },
		MuiDateTimePicker: { defaultProps: { format: 'DD.MM.YYYY HH:mm', ampm: false, slots: { openPickerIcon: pickerIcon } } },
		MuiInputLabel: {
			styleOverrides: {
				root: { color: t.palette.text.secondary, '&:not(.MuiInputLabel-shrink)': { fontSize: t.typography.body2.fontSize } },
				outlined: {
					lineHeight: '0.8em',
					'&.MuiInputLabel-sizeSmall': { lineHeight: '1em' },
					'&.MuiInputLabel-shrink': { background: 'transparent', padding: '0 8px', marginLeft: -6, lineHeight: '1.4375em' },
				},
			},
		},
		MuiAutocomplete: {
			styleOverrides: {
				root: { '& .MuiOutlinedInput-root': { padding: '3px 9px' }, '& .MuiButtonBase-root': { color: t.palette.text.primary } },
				option: { fontSize: t.typography.body2.fontSize },
				popupIndicator: { width: 'auto', height: 'auto' },
				clearIndicator: { width: 'auto', height: 'auto' },
			},
		},
		MuiTab: {
			styleOverrides: {
				root: {
					minHeight: 46, color: t.palette.text.primary, borderRadius: 4,
					'&:hover': { backgroundColor: alpha(t.palette.primary.main, t.palette.action.hoverOpacity), color: t.palette.primary.main },
					'&:focus-visible': { borderRadius: 4, outline: `2px solid ${t.palette.primary.main}`, outlineOffset: -3 },
				},
			},
		},
		MuiTabs: { styleOverrides: { vertical: { overflow: 'visible' } } },
		MuiDialog: { styleOverrides: { root: { '& .MuiBackdrop-root': { backgroundColor: alpha('#000', 0.7) } } } },
		MuiDialogTitle: { styleOverrides: { root: { fontSize: t.typography.h6.fontSize, fontWeight: 500 } } },
		MuiDialogContentText: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize, color: t.palette.text.primary } } },
		MuiTypography: { styleOverrides: { gutterBottom: { marginBottom: 12 } } },
		MuiDataGrid: {
			styleOverrides: {
				root: {
					'--DataGrid-rowBorderColor': t.palette.divider,
					borderColor: t.palette.divider,
					fontSize: t.typography.body2.fontSize,
					'& .MuiDataGrid-topContainer': { backgroundColor: t.palette.background.card },
					'& .MuiDataGrid-withBorderColor': { borderColor: t.palette.divider },
				},
			},
		},
	};
	return t;
}

// Card as MainCard in IS Suite: 1px border in divider colour, radius 4. Light mode: white, no shadow.
// Dark mode: a lighter surface than the page (background.card, elevation 1) and shadow z1, as MainCard does.
export const cardSx = {
	border: 1, borderColor: 'divider', borderRadius: 1, bgcolor: 'background.card', minWidth: 0,
	boxShadow: (t: Theme) => (t.palette.mode === 'dark' ? t.customShadows.z1 : 'none'),
} as const;

// Toast as in IS Suite (SNB-05): Alert inside a top-right Snackbar. White surface, shadow, radius 4,
// 4px left border and filled icon in the severity colour (icons: toastIconMapping in alert-snackbar.md), close ×.
export const toastSx = {
	bgcolor: 'background.paper', color: 'text.primary', borderRadius: 1, boxShadow: 3,
	borderLeft: 4, minWidth: '24rem', alignItems: 'center', typography: 'body1',
	'&.MuiAlert-colorSuccess': { borderLeftColor: 'success.main' },
	'&.MuiAlert-colorError': { borderLeftColor: 'error.main' },
	'&.MuiAlert-colorWarning': { borderLeftColor: 'warning.main' },
	'&.MuiAlert-colorInfo': { borderLeftColor: 'info.main' },
	'& .MuiAlert-icon': { mr: 3 },
} as const;

// MUI X DataGrid inside a card: the card is the frame (dataGridInMainCardSx in prod).
export const gridInCardSx = { border: 0, borderRadius: 0, '--DataGrid-t-color-background-base': 'transparent', backgroundColor: 'transparent' } as const;
