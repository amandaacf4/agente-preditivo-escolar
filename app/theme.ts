"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#101214",
      paper: "#171a1d",
    },
    primary: {
      main: "#24d0ae",
    },
    text: {
      primary: "#f4f7f6",
      secondary: "#a7b1ad",
    },
    divider: "rgba(255, 255, 255, 0.08)",
  },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 700,
      letterSpacing: 0,
    },
    button: {
      textTransform: "none",
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 8,
  },
});
