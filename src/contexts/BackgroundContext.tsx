import React, { createContext, useContext, useState } from 'react';
import { useTheme } from './ThemeContext';

interface BackgroundContextType {
  activeBackground: string | null;
  setActiveBackground: (url: string | null) => void;
}

const BackgroundContext = createContext<BackgroundContextType | undefined>(undefined);

export function BackgroundProvider({ children }: { children: React.ReactNode }) {
  const [activeBackground, setActiveBackground] = useState<string | null>(null);
  const { theme } = useTheme();

  // When a background is set, add it to the root element
  React.useEffect(() => {
    const root = document.documentElement;
    if (activeBackground) {
      root.style.backgroundImage = `url(${activeBackground})`;
      root.style.backgroundSize = 'cover';
      root.style.backgroundPosition = 'center';
      root.style.backgroundAttachment = 'fixed';
      // Remove theme classes when background is active
      root.classList.remove('light', 'dark');
    } else {
      root.style.backgroundImage = '';
      root.style.backgroundSize = '';
      root.style.backgroundPosition = '';
      root.style.backgroundAttachment = '';
      // Restore theme when background is removed
      root.classList.add(theme);
    }
  }, [activeBackground, theme]);

  return (
    <BackgroundContext.Provider value={{ activeBackground, setActiveBackground }}>
      {children}
    </BackgroundContext.Provider>
  );
}

export const useBackground = () => {
  const context = useContext(BackgroundContext);
  if (context === undefined) {
    throw new Error('useBackground must be used within a BackgroundProvider');
  }
  return context;
};