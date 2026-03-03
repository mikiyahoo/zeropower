'use client';

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      storageKey="zeropower-theme"
      enableSystem={false}
      themes={["light", "dark"]}
      defaultTheme="dark"
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
