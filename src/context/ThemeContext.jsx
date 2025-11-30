import React, { createContext, useState, useMemo, useContext } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// --- Theme Context Definition ---

// 1. Create the Context
export const ThemeContext = createContext({
  mode: "dark", 
  toggleTheme: () => {},
});

// 2. Custom Hook for easy context usage
export const useThemeContext = () => useContext(ThemeContext);

// 3. Theme Provider Component (Named Export: ThemeProviderCustom)
export const ThemeProviderCustom = ({ children }) => {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem("themeMode") || "dark";
    } catch (e) {
      console.error("Failed to read theme from localStorage:", e);
      return "dark";
    }
  });

  const toggleTheme = () => {
    setMode((prevMode) => {
      const newMode = prevMode === "light" ? "dark" : "light";
      try {
        localStorage.setItem("themeMode", newMode);
      } catch (e) {
        console.error("Failed to write theme to localStorage:", e);
      }
      return newMode;
    });
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === "light" ? "#1976d2" : "#00e5ff", 
          },
          secondary: {
            main: mode === "light" ? "#1de9b6" : "#f44336", 
          },
          background: {
            default: mode === "light" ? "#f4f6f9" : "#0a0f2d",
            paper: mode === "light" ? "#ffffff" : "#071b3b",
          },
          text: {
            primary: mode === "light" ? "rgba(0, 0, 0, 0.87)" : "#ffffff",
            secondary: mode === "light" ? "rgba(0, 0, 0, 0.6)" : "#cfd8dc",
          },
        },
        typography: {
          fontFamily: "Roboto, Inter, sans-serif",
        },
        components: {
          MuiCard: {
            defaultProps: {
              elevation: 0,
            },
            styleOverrides: {
              root: {
                borderRadius: '16px',
              },
            },
          },
        },
      }),
    [mode]
  ); 

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};