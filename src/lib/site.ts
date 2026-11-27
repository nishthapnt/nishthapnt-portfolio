/**
 * Absolute base URL for metadata (social previews, sitemap, robots).
 * Set NEXT_PUBLIC_SITE_URL once a custom domain is live; on Vercel the
 * production URL is picked up automatically; locally it falls back to dev.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);
