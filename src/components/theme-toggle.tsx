
"use client";

import * as React from "react";
import { useTheme } from "@/context/theme-provider";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
        <div className="w-10 h-10 flex items-center justify-center">
            <div className="w-6 h-6 animate-pulse rounded-full bg-muted"></div>
        </div>
    );
  }

  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={cn(
        "theme-toggle",
        "relative inline-flex items-center justify-center w-10 h-10 transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
        "hover:bg-accent hover:text-accent-foreground"
      )}
    >
      <div className={cn("sun-moon", { "is-dark": isDark })}>
        <div className="sun"></div>
        <div className="moon">
          <div className="crater"></div>
          <div className="crater"></div>
        </div>
      </div>
      <div className="stars">
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
      </div>
      <div className="cloud-part"></div>
    </button>
  );
}
