import { ThemeOptions } from '@mui/material';

export type ThemeType = 'dark' | 'light' | 'water';

export const themes: Record<ThemeType, ThemeOptions> = {
  light: {
    palette: {
      mode: 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#e6e1e1',
      },
      background: {
        default: '#f5f5f5',
        paper: '#ffffff',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            textTransform: 'none',
            fontWeight: 600,
          },
          outlined: {
            borderColor: '#cccccc',
          },
        },
      },
    },
  },
  dark: {
    palette: {
      mode: 'dark',
      primary: {
        main: '#90caf9',
      },
      secondary: {
        main: '#757575',
      },
      background: {
        default: '#121212',
        paper: '#333333',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            textTransform: 'none',
            fontWeight: 600,
          },
          outlined: {
            borderColor: '#666666',
          },
        },
      },
    },
  },
  water: {
    palette: {
      mode: 'light',
      primary: {
        main: '#00bcd4',
      },
      secondary: {
        main: '#757575',
      },
      background: {
        default: '#e1f5fe',
        paper: '#b3e5fc',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            textTransform: 'none',
            fontWeight: 600,
          },
          outlined: {
            borderColor: '#00bcd4',
          },
        },
      },
    },
  },
};
