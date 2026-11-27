'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type * as React from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      // Same reason as InlineScript: the client copy of the theme script must
      // not look executable, or React warns when the layout re-renders.
      scriptProps={
        typeof window === 'undefined' ? undefined : { type: 'text/plain' }
      }
    >
      {children}
    </NextThemesProvider>
  )
}
