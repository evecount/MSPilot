"use client"

import * as React from "react"

// This is no longer used but kept to avoid breaking imports.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
