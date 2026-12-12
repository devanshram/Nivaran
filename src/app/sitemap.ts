import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// [PLACEHOLDER] Replace with actual domain
const BASE_URL = 'https://nivaran.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${BASE_URL}/founders`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
  ];

  // Blog posts - add dynamically from blog data
  const blogPosts = [
    'what-to-do-when-health-insurance-claim-rejected',
    'understanding-insurance-ombudsman-india',
    'how-short-settling-works-challenge-it',
  ].map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPosts];
}
