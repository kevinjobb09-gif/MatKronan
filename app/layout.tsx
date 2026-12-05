import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://matkronan.se"),
  openGraph: { siteName: "MatKronan", locale: "sv_SE", type: "website" },
  twitter: { card: "summary_large_image" },
  title: "MatKronan – matbudget, inköpslista och recept för studenter",
  description:
    "Planera maten efter din budget. Skriv in vad du har att handla för i månaden, välj butik och hur du vill äta, och se en veckas inköpslista och billiga recept. Gratis.",
  alternates: { canonical: "/" },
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
