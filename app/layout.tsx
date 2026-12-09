import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOLU BRANDS — Fashion, Footwear & Creative Direction",
  description:
    "The creative portfolio of Tolu Brands. Fashion design, shoe pattern making and thoughtful creative direction.",
  keywords: ["Tolu Brands", "fashion design", "shoe pattern making", "creative direction"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}