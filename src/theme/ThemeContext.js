import React, { createContext, useState, useContext, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { lightColors, darkColors } from './colors';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  // Uncomment to force light/dark mode for testing
  // useEffect(() => setIsDark(false), []);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const theme = {
    colors: isDark ? darkColors : lightColors,
    toggleTheme,
    isDark,
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
