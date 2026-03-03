"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const handleToggleTheme = () => {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    setTheme(isDark ? "light" : "dark");
    window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 260);
  };

  return (
    <button
      aria-label="Toggle theme"
      aria-pressed={mounted ? isDark : true}
      onClick={handleToggleTheme}
      className="relative flex items-center justify-center w-9 h-9 rounded-xl
                 border border-[var(--surface-border)]
                 bg-[var(--surface)]
                 backdrop-blur-md
                 text-[hsl(var(--muted-foreground))]
                 hover:text-[hsl(var(--primary))]
                 hover:border-[var(--brand-primary)]
                 hover:shadow-[0_0_16px_var(--brand-glow)]
                 transition-all duration-300 ease-out
                 focus-visible:outline-none focus-visible:ring-2
                 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
    >
      {/* Sun icon — visible in dark mode (switching to light) */}
      <Sun
        className="absolute h-[1.1rem] w-[1.1rem] transition-all duration-300"
        style={{
          opacity: isDark ? 1 : 0,
          transform: isDark ? "rotate(0deg) scale(1)" : "rotate(90deg) scale(0)",
        }}
      />
      {/* Moon icon — visible in light mode (switching to dark) */}
      <Moon
        className="absolute h-[1.1rem] w-[1.1rem] transition-all duration-300"
        style={{
          opacity: isDark ? 0 : 1,
          transform: isDark ? "rotate(-90deg) scale(0)" : "rotate(0deg) scale(1)",
        }}
      />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
