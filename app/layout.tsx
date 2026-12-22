import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOLU BRANDS — Designed with Intention",
  description:
    "TOLU BRANDS is an emerging fashion and design brand shaped by simplicity, quality and sophisticated creative expression. Fashion design and footwear pattern making.",
  keywords: ["Tolu Brands", "fashion design", "shoe pattern making", "creative direction"],
  icons: { icon: "/favicon.jpeg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}