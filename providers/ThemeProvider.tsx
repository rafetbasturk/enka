"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

const subscribeToHydration = () => () => {};

export function ThemeProvider({
  children,
  scriptProps,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const isClientRender = React.useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );

  // The bootstrap runs on the initial HTML load. On client remounts,
  // next-themes applies the saved theme through its effects.
  return (
    <NextThemesProvider
      {...props}
      scriptProps={
        isClientRender ? { ...scriptProps, type: "text/plain" } : scriptProps
      }
    >
      {children}
    </NextThemesProvider>
  );
}
