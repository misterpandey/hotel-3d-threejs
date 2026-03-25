"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { Toaster } from "sonner";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <SmoothScrollProvider>
        {children}
        <Toaster richColors position="top-right" theme="dark" />
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
