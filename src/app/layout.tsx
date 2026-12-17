import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/content";
import { contact, intlPhone } from "@/lib/contact";
import "./globals.css";

// Geist (the SL Brothers typeface) is self-hosted from the geist package, so no request goes to a font service.

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} \u2014 AI Agents, Automation & Software, London`, template: `%s \u2014 ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#121614", width: "device-width", initialScale: 1 };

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
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
