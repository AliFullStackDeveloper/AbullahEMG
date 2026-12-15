"use client";

import { THEME_INIT_SCRIPT } from "@/lib/theme";

export function ThemeScript() {
  // Execute before first paint on full loads; React does not execute scripts on soft navigation.
  return <script id="theme-init" type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />;
}
