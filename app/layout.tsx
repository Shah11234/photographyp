import type { Metadata, Viewport } from "next";
import "@fontsource-variable/libre-caslon-condensed";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/pinyon-script";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: "Brynn Rileigh, Virginia and travel photographer", template: "%s | Brynn Rileigh" },
  description: site.description,
  robots: { index: site.live, follow: site.live },
  openGraph: { type: "website", siteName: "by Brynn Rileigh", description: site.description },
};

export const viewport: Viewport = { themeColor: "#222b1a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
