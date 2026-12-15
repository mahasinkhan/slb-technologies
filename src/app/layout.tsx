import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PageTint } from "@/components/page-tint";
import { site } from "@/lib/content";
import { contact, intlPhone } from "@/lib/contact";
import "./globals.css";

// Self-hosted, subset fonts (Latin only, only the weights the site uses).
// next/font preloads them and sizes the fallback font so text does not jump when they arrive.
const geistSans = localFont({
  src: "../fonts/geist-sans.woff2",
  variable: "--font-geist-sans",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: "Arial",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const geistMono = localFont({
  src: "../fonts/geist-mono.woff2",
  variable: "--font-geist-mono",
  weight: "400",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

const newsreader = localFont({
  src: [
    { path: "../fonts/newsreader-roman.woff2", weight: "400", style: "normal" },
    { path: "../fonts/newsreader-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} \u2014 AI Agents, Automation & Software, London`, template: `%s \u2014 ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: new URL("/brand/slb-mark-256.png", site.url).toString(),
    email: site.email,
    ...(contact.phone ? { telephone: intlPhone(contact.phone) } : {}),
    foundingDate: String(site.founded),
    address: { "@type": "PostalAddress", streetAddress: "167-169 Great Portland Street, 5th Floor", addressLocality: "London", postalCode: "W1W 5PF", addressCountry: "GB" },
  };
  return (
    <html lang="en-GB" className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <PageTint />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
