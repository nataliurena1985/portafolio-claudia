import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#9b8cff" },
    secondary: { main: "#c4b5fd" },
    background: { default: "#0a1024", paper: "#141e3d" },
    success: { main: "#c4b5fd" },
    text: { primary: "#f7f8ff", secondary: "#ccd3ea" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontFamily: '"Inter", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Inter", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Inter", sans-serif', fontWeight: 600 },
    h4: { fontFamily: '"Inter", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Inter", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Inter", sans-serif', fontWeight: 600 },
    subtitle1: { fontFamily: '"Inter", sans-serif', fontWeight: 600 },
    subtitle2: { fontFamily: '"Inter", sans-serif', fontWeight: 600 },
    body1: { fontFamily: '"Inter", sans-serif', fontWeight: 400 },
    body2: { fontFamily: '"Inter", sans-serif', fontWeight: 400 },
    button: { textTransform: "none", fontWeight: 600, fontFamily: '"Inter", sans-serif' },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 12, paddingInline: 20, paddingBlock: 10 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 12 } } },
  },
});
