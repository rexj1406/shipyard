import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Downloaded at build time and self-hosted: no request to Google at runtime.
const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "ShipYard",
  description: "Gear for people who build, run, and explore.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
