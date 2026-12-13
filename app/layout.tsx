import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { googleSiteVerification, homeDescription, profile, siteUrl } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { MotionLayer } from "@/components/MotionLayer";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} · ${profile.role}`, template: `%s · ${profile.name}` },
  description: homeDescription,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  robots: { index: true, follow: true },
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
  keywords: ["AI business consultant", "Business Analyst", "AI analytics", "requirements engineering", "data governance", "Geelong", "Melbourne", "applied AI"],
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: homeDescription,
    type: "website",
    siteName: profile.name,
    locale: "en_AU",
  },
  twitter: { card: "summary_large_image" },
};

// Structured data so search engines understand who the site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: profile.name,
      description: homeDescription,
      inLanguage: "en-AU",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      url: `${siteUrl}/`,
      email: `mailto:${profile.links.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Geelong", addressRegion: "VIC", addressCountry: "AU" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Deakin University" },
        { "@type": "CollegeOrUniversity", name: "North South University" },
      ],
      knowsAbout: ["Business analysis", "Requirements engineering", "User acceptance testing", "Data governance", "Applied artificial intelligence"],
      sameAs: [profile.links.linkedin, profile.links.github],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#131209",
  colorScheme: "dark",
};

// GitHub Pages can't send headers, so the security policy is set here instead.
const csp = [
  "default-src 'self'",
  // Next's development mode needs eval for its debugging tools; the built site never allows it.
  process.env.NODE_ENV === "production" ? "script-src 'self' 'unsafe-inline'" : "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <MotionLayer />
        {children}
      </body>
    </html>
  );
}
