export interface Property {
  slug: string
  title: string
  image: string
  listingType: 'satilik' | 'kiralik'
  featured?: boolean
  propertyType: string
  district: string
  city: string
  size: number
  rooms: string
  bathrooms?: number
  price: number
  currency?: string
}

export function usePropertyFormat() {
  function formatPrice(price: number, currency = 'TRY'): string {
    if (currency === 'TRY') {
      if (price >= 1_000_000) {
        const millions = price / 1_000_000
        return `${millions % 1 === 0 ? millions : millions.toFixed(1)} Milyon ₺`
      }
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY',
        maximumFractionDigits: 0,
      }).format(price)
    }
    if (currency === 'USD') {
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(price)
    }
    return String(price)
  }

  function formatPricePerSqm(price: number, size: number): string {
    const ppm = Math.round(price / size)
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      maximumFractionDigits: 0,
    }).format(ppm)
  }

  function listingTypeLabel(type: 'satilik' | 'kiralik'): string {
    return type === 'satilik' ? 'Satılık' : 'Kiralık'
  }

  return { formatPrice, formatPricePerSqm, listingTypeLabel }
}

export function usePropertyFilters() {
  const filters = reactive({
    type: '',
    propertyType: '',
    city: '',
    district: '',
    rooms: '',
    priceMin: '',
    priceMax: '',
    minSize: '',
  })

  function clearFilters() {
    Object.keys(filters).forEach(k => {
      (filters as Record<string, string>)[k] = ''
    })
  }

  const hasActiveFilters = computed(() =>
    Object.values(filters).some(v => v !== '')
  )

  function applyToProperties<T extends Property>(properties: T[]): T[] {
    let list = [...properties]

    if (filters.type) list = list.filter(p => p.listingType === filters.type)
    if (filters.propertyType) list = list.filter(p => p.propertyType.toLowerCase() === filters.propertyType)
    if (filters.city) list = list.filter(p => p.city.toLowerCase().includes(filters.city.toLowerCase()))
    if (filters.district) list = list.filter(p => p.district.toLowerCase().includes(filters.district.toLowerCase()))
    if (filters.rooms) list = list.filter(p => p.rooms === filters.rooms)
    if (filters.priceMin) list = list.filter(p => p.price >= Number(filters.priceMin))
    if (filters.priceMax) list = list.filter(p => p.price <= Number(filters.priceMax))
    if (filters.minSize) list = list.filter(p => p.size >= Number(filters.minSize))

    return list
  }

  return { filters, clearFilters, hasActiveFilters, applyToProperties }
}
