/**
 * Composable for setting page-specific SEO metadata
 */
export function usePageSEO(options: {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
}) {
  const siteUrl = 'https://kurklugayrimenkul.com'
  const defaultImage = `${siteUrl}/og-image.jpg`

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: `${options.title} | Kürklü Gayrimenkul`,
    ogDescription: options.description,
    ogImage: options.image || defaultImage,
    ogType: options.type || 'website',
    twitterTitle: `${options.title} | Kürklü Gayrimenkul`,
    twitterDescription: options.description,
    twitterImage: options.image || defaultImage,
    robots: options.noindex ? 'noindex,nofollow' : 'index,follow',
  })
}

/**
 * Composable for property detail page SEO
 */
export function usePropertySEO(property: {
  title: string
  description: string
  price: number
  city: string
  district: string
  propertyType: string
  size: number
  rooms: string
  image: string
}) {
  const formattedPrice = new Intl.NumberFormat('tr-TR').format(property.price)
  const desc = `${property.title} - ${property.district}, ${property.city}. ${property.size} m², ${property.rooms}. Fiyat: ${formattedPrice} ₺. Kürklü Gayrimenkul.`

  usePageSEO({
    title: property.title,
    description: desc,
    image: property.image,
    type: 'article',
  })

  // useSchemaOrg([
  //   defineRealEstateListing({
  //     name: property.title,
  //     description: property.description,
  //   }),
  // ])
}
