import { AppLayout } from "@/components/layout/app-layout";
import { ThemeProvider } from "@/components/providers/theme-provider";
import type { ReactNode } from "react";

export default function ApplicationGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AppLayout>{children}</AppLayout>
    </ThemeProvider>
  );
}
