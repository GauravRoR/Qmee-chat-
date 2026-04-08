import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#F0186A',
      light: '#FF5BA3',
      dark: '#C0004E',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#FF8FB1',
      light: '#FFB3CC',
      dark: '#E0527A',
    },
    background: {
      default: '#FDF8FA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A2E',
      secondary: '#6B7280',
    },
    grey: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
    },
    divider: '#F0E6EC',
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.03em' },
    h2: { fontWeight: 700, letterSpacing: '-0.02em' },
    h3: { fontWeight: 600, letterSpacing: '-0.01em' },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
    body2: { fontSize: '0.8125rem', lineHeight: 1.5 },
    caption: { fontSize: '0.75rem' },
  },
  shape: {
    borderRadius: 16,
  },
  shadows: [
    'none',
    '0 1px 3px rgba(240,24,106,0.06), 0 1px 2px rgba(0,0,0,0.04)',
    '0 4px 6px rgba(240,24,106,0.07), 0 2px 4px rgba(0,0,0,0.05)',
    '0 10px 15px rgba(240,24,106,0.08), 0 4px 6px rgba(0,0,0,0.05)',
    '0 20px 25px rgba(240,24,106,0.09), 0 8px 10px rgba(0,0,0,0.04)',
    '0 25px 50px rgba(240,24,106,0.12)',
    ...Array(19).fill('none'),
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          letterSpacing: '0.01em',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 16,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});

export default theme;
