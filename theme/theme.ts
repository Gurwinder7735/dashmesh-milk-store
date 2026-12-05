import { createTheme } from "@mui/material/styles";

export const dairyTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0D6E4E",
      light: "#15996C",
      dark: "#064E3B",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#10B981",
      light: "#D1FAE5",
      dark: "#047857",
      contrastText: "#064E3B",
    },
    background: {
      default: "#F6F8F7",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A202C",
      secondary: "#4A5568",
    },
    divider: "#E2E8F0",
    success: {
      main: "#0D6E4E",
      light: "#ECFDF5",
    },
    warning: {
      main: "#D97706",
      light: "#FEF3C7",
    },
    error: {
      main: "#DC2626",
      light: "#FEE2E2",
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily:
      "var(--font-noto-gurmukhi), var(--font-plus-jakarta), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h4: {
      fontWeight: 700,
      fontSize: "1.65rem",
      lineHeight: 1.3,
    },
    h5: {
      fontWeight: 700,
      fontSize: "1.35rem",
      lineHeight: 1.35,
    },
    h6: {
      fontWeight: 700,
      fontSize: "1.125rem",
      lineHeight: 1.4,
    },
    subtitle1: {
      fontWeight: 600,
      fontSize: "1.05rem",
      lineHeight: 1.45,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.55,
    },
    body2: {
      fontSize: "0.925rem",
      lineHeight: 1.5,
    },
    button: {
      fontWeight: 600,
      fontSize: "1rem",
      textTransform: "none",
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 48,
          borderRadius: 12,
          paddingLeft: 18,
          paddingRight: 18,
          fontWeight: 600,
        },
        sizeLarge: {
          minHeight: 54,
          fontSize: "1.05rem",
          borderRadius: 14,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minWidth: 48,
          minHeight: 48,
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: "1px solid #E2E8F0",
          boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
          backgroundImage: "none",
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "#FFFFFF",
          minHeight: 52,
          fontSize: "1.05rem",
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: "1rem",
          fontWeight: 500,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          minHeight: 36,
          fontSize: "0.9rem",
          fontWeight: 600,
          borderRadius: 10,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
        },
      },
    },
  },
});
