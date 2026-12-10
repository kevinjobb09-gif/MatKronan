import type { Metadata, Viewport } from "next";
import Matning from "@/components/Matning";
import Nav from "@/components/Nav";
import { ValProvider } from "@/components/Val";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://matkronan.se"),
  openGraph: { siteName: "MatKronan", locale: "sv_SE", type: "website" },
  twitter: { card: "summary_large_image" },
  title: "MatKronan – matbudget, inköpslista och recept för studenter",
  description:
    "Planera maten efter din budget. Skriv in vad du har att handla för i månaden, välj butik och hur du vill äta, och se en veckas inköpslista och billiga recept. Gratis.",
  alternates: { canonical: "/" },
  appleWebApp: { capable: true, title: "MatKronan", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14532d",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body>
        <ValProvider>
          {process.env.NEXT_PUBLIC_VISA_UTKAST === "1" && (
            <p className="forhand" role="note">
              Förhandsvisning: syns inte på matkronan.se än. Skriv inte upp dig på väntelistan här, den sparar på riktigt.
            </p>
          )}
          <Nav />
          <div className="innehall">{children}</div>
          <Matning />
        </ValProvider>
      </body>
    </html>
  );
}
