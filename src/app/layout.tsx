// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "../lib/providers";

export const metadata: Metadata = {
  title: "RTK Query News",
  description: "Practice app for RTK Query with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="container py-6">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
