import { alpha } from '@mui/material/styles';

export const GREY = {
  100: '#F9F5EF', 200: '#F1E9DE', 300: '#E5D9C8', 400: '#CBB99F', 500: '#A68F73',
  600: '#7A6A58', 700: '#57493B', 800: '#3A2E24', 900: '#2B2118',
};

export const palette = {
  mode: 'light' as const,
  primary: { lighter: '#FBE9DE', light: '#D98B63', main: '#B85C38', dark: '#96461F', darker: '#71300F', contrastText: '#FFFFFF' },
  secondary: { lighter: '#E9EFE2', light: '#A9BC96', main: '#7D8F69', dark: '#5C6E4C', darker: '#405033', contrastText: '#FFFFFF' },
  info: { lighter: '#E0F2F7', light: '#6EC6DB', main: '#2E93AD', dark: '#1B6B80', darker: '#0F4554', contrastText: '#FFFFFF' },
  success: { lighter: '#E4F3E4', light: '#7BC47F', main: '#3E9B4F', dark: '#2B7439', darker: '#1B4D25', contrastText: '#FFFFFF' },
  warning: { lighter: '#FFF3D6', light: '#FFCF6B', main: '#F2A81D', dark: '#C67F06', darker: '#8F5A00', contrastText: '#2B2118' },
  error: { lighter: '#FDE4DE', light: '#F49B86', main: '#DE5B3C', dark: '#B23D20', darker: '#7E2812', contrastText: '#FFFFFF' },
  grey: GREY,
  divider: alpha(GREY[500], 0.24),
  text: { primary: GREY[900], secondary: GREY[600], disabled: alpha(GREY[600], 0.6) },
  background: { paper: '#FFFFFF', default: '#F7F2EA', neutral: '#F1E9DE' },
  action: {
    hover: alpha(GREY[500], 0.08),
    selected: alpha(GREY[500], 0.16),
    disabled: alpha(GREY[500], 0.8),
    disabledBackground: alpha(GREY[500], 0.24),
  },
};
