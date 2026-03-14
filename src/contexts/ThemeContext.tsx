import React from 'react';

export function ThemeProvider({ children, defaultTheme }: { children: React.ReactNode, defaultTheme: string }) {
  return <>{children}</>;
}
