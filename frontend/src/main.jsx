import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import App from "./App.jsx";

const theme = createTheme({
  palette: {
    primary: { main: "#1e3a5f" },
    background: { default: "#f3f5f9" },
  },
  shape: { borderRadius: 10 },
  typography: { fontFamily: '"Segoe UI", Roboto, Arial, sans-serif' },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
);