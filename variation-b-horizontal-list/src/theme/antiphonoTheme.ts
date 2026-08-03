import { createTheme, type ThemeOptions, type PaletteMode } from '@mui/material/styles';

/**
 * Antiphono design tokens, synced from the Figma file:
 * DEMO_Design System — https://www.figma.com/design/oj8ena9GYcGYO39Rvp7KPG/DEMO_Design-System
 *
 * Extracted 2026-08-03 via Figma's Variables panel (collections: palette, material/colors,
 * shape, spacing, breakpoints), exported as JSON and read directly — not eyeballed from
 * screenshots. The palette/typography/shape/spacing values below match the Material UI
 * library's own default theme almost exactly (this Figma file is built on the official
 * "Material UI for Figma" kit); the one deliberate departure found is the `xs` breakpoint.
 *
 * If Antiphono's real brand palette/type later diverges from this Figma file, re-run the
 * same export (Figma → Variables panel → select collection → Export) and update the
 * `light` / `dark` objects below.
 */

const lightPalette = {
  mode: 'light' as PaletteMode,
  primary: {
    main: '#2196F3',
    light: '#42A5F5',
    dark: '#1E88E5',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#9C27B0',
    light: '#BA68C8',
    dark: '#7B1FA2',
    contrastText: '#FFFFFF',
  },
  error: {
    main: '#D32F2F',
    light: '#EF5350',
    dark: '#C62828',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#EF6C00',
    light: '#FF9800',
    dark: '#E65100',
    contrastText: '#FFFFFF',
  },
  info: {
    main: '#0288D1',
    light: '#03A9F4',
    dark: '#01579B',
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#2E7D32',
    light: '#4CAF50',
    dark: '#1B5E20',
    contrastText: '#FFFFFF',
  },
  text: {
    primary: 'rgba(0, 0, 0, 0.87)',
    secondary: 'rgba(0, 0, 0, 0.6)',
    disabled: 'rgba(0, 0, 0, 0.38)',
  },
  background: {
    default: '#FFFFFF',
    paper: '#FFFFFF',
  },
  divider: 'rgba(0, 0, 0, 0.12)',
  action: {
    active: 'rgba(0, 0, 0, 0.56)',
    hover: 'rgba(0, 0, 0, 0.04)',
    selected: 'rgba(0, 0, 0, 0.08)',
    disabled: 'rgba(0, 0, 0, 0.38)',
    disabledBackground: 'rgba(0, 0, 0, 0.12)',
    focus: 'rgba(0, 0, 0, 0.12)',
  },
};

const darkPalette = {
  mode: 'dark' as PaletteMode,
  primary: {
    main: '#90CAF9',
    light: '#E3F2FD',
    dark: '#42A5F5',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  secondary: {
    main: '#CE93D8',
    light: '#F3E5F5',
    dark: '#AB47BC',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  error: {
    main: '#F44336',
    light: '#E57373',
    dark: '#D32F2F',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#FFA726',
    light: '#FFB74D',
    dark: '#F57C00',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  info: {
    main: '#29B6F6',
    light: '#4FC3F7',
    dark: '#0288D1',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  success: {
    main: '#66BB6A',
    light: '#81C784',
    dark: '#388E3C',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  text: {
    primary: '#FFFFFF',
    secondary: 'rgba(255, 255, 255, 0.7)',
    disabled: 'rgba(255, 255, 255, 0.38)',
  },
  background: {
    default: '#121212',
    paper: '#1E1E1E',
  },
  divider: 'rgba(255, 255, 255, 0.12)',
  action: {
    active: 'rgba(255, 255, 255, 0.56)',
    hover: 'rgba(255, 255, 255, 0.08)',
    selected: 'rgba(255, 255, 255, 0.16)',
    disabled: 'rgba(255, 255, 255, 0.38)',
    disabledBackground: 'rgba(255, 255, 255, 0.12)',
    focus: 'rgba(255, 255, 255, 0.12)',
  },
};

// Confirmed against the Figma "Typography" page (h1 sample inspected pixel-for-pixel:
// Roboto / 96px / weight 300 / line-height 116.7% / letter-spacing -1.5px). The rest of
// the scale below is Material UI's standard default scale, which this file's h1 matches.
const typography: ThemeOptions['typography'] = {
  fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  h1: { fontWeight: 300, fontSize: '6rem', lineHeight: 1.167, letterSpacing: '-0.01562em' },
  h2: { fontWeight: 300, fontSize: '3.75rem', lineHeight: 1.2, letterSpacing: '-0.00833em' },
  h3: { fontWeight: 400, fontSize: '3rem', lineHeight: 1.167, letterSpacing: '0em' },
  h4: { fontWeight: 400, fontSize: '2.125rem', lineHeight: 1.235, letterSpacing: '0.00735em' },
  h5: { fontWeight: 400, fontSize: '1.5rem', lineHeight: 1.334, letterSpacing: '0em' },
  h6: { fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.6, letterSpacing: '0.0075em' },
  subtitle1: { fontWeight: 400, fontSize: '1rem', lineHeight: 1.75, letterSpacing: '0.00938em' },
  subtitle2: { fontWeight: 500, fontSize: '0.875rem', lineHeight: 1.57, letterSpacing: '0.00714em' },
  body1: { fontWeight: 400, fontSize: '1rem', lineHeight: 1.5, letterSpacing: '0.00938em' },
  body2: { fontWeight: 400, fontSize: '0.875rem', lineHeight: 1.43, letterSpacing: '0.01071em' },
  button: { fontWeight: 500, fontSize: '0.875rem', lineHeight: 1.75, letterSpacing: '0.02857em', textTransform: 'uppercase' },
  caption: { fontWeight: 400, fontSize: '0.75rem', lineHeight: 1.66, letterSpacing: '0.03333em' },
  overline: { fontWeight: 400, fontSize: '0.75rem', lineHeight: 2.66, letterSpacing: '0.08333em', textTransform: 'uppercase' },
};

// Figma "shape" variable collection: borderRadius = 4 (Mode 1).
const shape = { borderRadius: 4 };

// Figma "breakpoints" variable collection. Note `xs` is 444 here, not MUI's stock 0 —
// this is the one confirmed deliberate deviation from default Material UI found in the file.
const breakpoints: ThemeOptions['breakpoints'] = {
  values: { xs: 444, sm: 600, md: 900, lg: 1200, xl: 1536 },
};

// Figma "spacing" variable collection: unit 1 = 8px (MUI's default spacing factor),
// scaling linearly (2 = 16px, 3 = 24px, ... 12 = 96px).
const spacing = 8;

export function getAntiphonoTheme(mode: PaletteMode) {
  return createTheme({
    palette: mode === 'light' ? lightPalette : darkPalette,
    typography,
    shape,
    breakpoints,
    spacing,
  });
}

export const antiphonoLightTheme = getAntiphonoTheme('light');
export const antiphonoDarkTheme = getAntiphonoTheme('dark');
