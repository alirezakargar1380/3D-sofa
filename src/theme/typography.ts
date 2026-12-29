import type { ThemeOptions } from '@mui/material/styles';

type TypographyOptions = ThemeOptions['typography'];

export const fontFamily = "'Peyda', Tahoma, 'Segoe UI', system-ui, sans-serif";

function pxToRem(value: number) {
  return `${value / 16}rem`;
}

export const typography: TypographyOptions = {
  fontFamily,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 700,
  h1: { fontWeight: 800, lineHeight: 1.25, fontSize: pxToRem(40) },
  h2: { fontWeight: 800, lineHeight: 1.3, fontSize: pxToRem(32) },
  h3: { fontWeight: 700, lineHeight: 1.35, fontSize: pxToRem(26) },
  h4: { fontWeight: 700, lineHeight: 1.4, fontSize: pxToRem(21) },
  h5: { fontWeight: 700, lineHeight: 1.45, fontSize: pxToRem(18) },
  h6: { fontWeight: 700, lineHeight: 1.5, fontSize: pxToRem(16) },
  subtitle1: { fontWeight: 600, lineHeight: 1.6, fontSize: pxToRem(16) },
  subtitle2: { fontWeight: 600, lineHeight: 1.6, fontSize: pxToRem(14) },
  body1: { lineHeight: 1.9, fontSize: pxToRem(16) },
  body2: { lineHeight: 1.85, fontSize: pxToRem(14) },
  caption: { lineHeight: 1.6, fontSize: pxToRem(12) },
  overline: { fontWeight: 700, lineHeight: 1.6, fontSize: pxToRem(12) },
  button: { fontWeight: 600, lineHeight: 1.6, fontSize: pxToRem(14), textTransform: 'none' },
};
