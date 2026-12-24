import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import App from "./App.jsx";

const theme = createTheme({
  palette: {
  mode: "dark",
  primary: { main: "#83c8ac" },
  background: { default: "#1a212b", paper: "#252b37" },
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