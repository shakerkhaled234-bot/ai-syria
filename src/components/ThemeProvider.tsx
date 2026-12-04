"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// الوضع الداكن هو الأساسي، والمستخدم بيقدر يبدّل (وبينحفظ اختياره بالمتصفح)
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
