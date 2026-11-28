import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MatKronan – matbudgeten som börjar med dina pengar",
  description:
    "Skriv in din månadsbudget och din butik. MatKronan gör veckans inköpslista och recept, och sparar en pott till fri handling. Skriv upp dig på väntelistan.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14532d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
