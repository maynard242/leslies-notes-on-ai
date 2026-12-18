import { StrictMode } from "react";
import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl, site } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import "katex/dist/katex.min.css";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: site.name, template: `%s · ${site.shortName}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning> {/* Theme script sets data-theme before hydration */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Content Security Policy: defense-in-depth for rendered HTML */}
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' cdnjs.cloudflare.com; img-src 'self' https: data:; font-src 'self' data:;" />
      </head>
      <body className={`${sans.variable} ${serif.variable}`}>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">
          <StrictMode>{children}</StrictMode>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
