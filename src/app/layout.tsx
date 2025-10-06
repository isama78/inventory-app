// /app/layout.tsx
import { ReactNode } from "react";
import { ThemeRegistry } from "@/app/context/ThemeContext";
import { AuthProvider } from "@/app/context/AuthContext";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <AuthProvider>
            {children}{" "}
            {/* Aquí se renderizan los nested layouts como dashboard */}
          </AuthProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
