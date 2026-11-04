import type { NextConfig } from "next";

// The site is exported as static files so it can be hosted on GitHub Pages.
// GitHub Pages can't send custom response headers, so the Content-Security-Policy is set
// with a <meta> tag in app/layout.tsx instead, and GitHub serves github.io over HTTPS with HSTS.
// When later phases need a server (Supabase auth, private posts, Strava webhooks), move to a
// host such as Vercel and bring back the header-based security config.

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
