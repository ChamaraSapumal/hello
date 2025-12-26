import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://chamarasapumal.github.io'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [], // Add routes here if you have any private pages in the future
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}