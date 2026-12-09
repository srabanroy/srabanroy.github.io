import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/source-sans-3";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#11121f" },
  ],
};

// GitHub Pages can't send headers, so the security policy is set here instead.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
