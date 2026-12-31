// layout.tsx
import type { Metadata } from "next";
import { fraunces, geistSans, geistMono } from "./fonts";
import "./globals.css";
import "./loop.css";
import { GeneralProvider } from "./contexts/generalContext";
import { LanguageProvider } from "./contexts/languageContext";

const SITE_URL = "https://www.michaelbullet.dev";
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
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Michael Bullet - Software Architect, Application Security" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Bullet - Security Engineer",
    description: DESC,
    images: ["/og.png"],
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
