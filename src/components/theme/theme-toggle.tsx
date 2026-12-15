"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getServerThemeSnapshot, getThemeSnapshot, subscribeToTheme, toggleTheme } from "@/lib/theme";
import { Button } from "@/components/ui/button";

export function ThemeToggle({ locale }: { locale: Locale }) {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const label = locale === "ar"
    ? (theme === "dark" ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن")
    : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode");

  return <Button type="button" variant="ghost" size="icon" onClick={toggleTheme} className="theme-toggle" aria-label={label} title={label}>
    <Moon className="theme-moon" aria-hidden="true" />
    <Sun className="theme-sun" aria-hidden="true" />
  </Button>;
}
