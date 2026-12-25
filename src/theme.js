import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#9a8cff" },
    secondary: { main: "#5ee6c5" },
    background: { default: "#0c0a18", paper: "#191735" },
    success: { main: "#5ee6c5" },
    text: { primary: "#f7f6ff", secondary: "#cbc7e6" },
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
    button: { textTransform: "none", fontWeight: 700, fontFamily: '"Inter", sans-serif' },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 12, paddingInline: 20, paddingBlock: 10 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 12 } } },
  },
});
