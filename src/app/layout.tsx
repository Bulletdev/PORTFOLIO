// layout.tsx
import type { Metadata } from "next";
import { fraunces, geistSans, geistMono } from "./fonts";
import "./globals.css";
import "./loop.css";
import { GeneralProvider } from "./contexts/generalContext";
import { LanguageProvider } from "./contexts/languageContext";

const SITE_URL = "https://www.michaelbullet.com";
const DESC =
  "Michael Bullet - Security Engineer. Arquiteto sistemas financeiros seguros (Elixir/OTP, Ruby, Go), AppSec/DevSecOps e seguranca ofensiva. Fundador da Effront.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Michael Bullet - Security Engineer",
    template: "%s - Michael Bullet",
  },
  description: DESC,
  icons: { icon: "/bulletlogo.png" },
  openGraph: {
    title: "Michael Bullet - Security Engineer",
    description: DESC,
    url: SITE_URL,
    siteName: "Michael Bullet",
    images: [{ url: "/preview.png", width: 1340, height: 860, alt: "Michael Bullet" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Bullet - Security Engineer",
    description: DESC,
    images: ["/preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable}`}>
      <body className="loop">
        <LanguageProvider>
          <GeneralProvider>{children}</GeneralProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
