import React, {
  createContext,
  useContext,
  useState
} from 'react';

const ThemeContext = createContext<any>(null);

export function ThemeProviderCustom({ children }: any) {

  const [darkMode, setDarkMode] = useState(true);

  const theme = darkMode
    ? {
        background: '#0a0914',
        text: '#ffffff',
        card: 'rgba(255,255,255,0.04)',
        border: '#D5346F'
      }
    : {
        background: '#ffffff',
        text: '#000000',
        card: '#f2f2f2',
        border: '#d675e1'
      };

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        setDarkMode,
        theme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeCustom() {
  return useContext(ThemeContext);
}