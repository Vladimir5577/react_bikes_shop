import { useState, useEffect } from 'react'
import { Product, Brand, Category } from '@/types'

const API_URL = import.meta.env.VITE_API_URL || ''

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`)
  }
  return res.json()
}

// API Response types (Symfony -> React mapping)
export interface ApiPhoto {
  mini: string
  thumb: string
  detail: string
  original: string
}

export interface ApiProduct {
  // Symfony serializer uses `id` as product slug.
  id: string
  name: string
  fullName?: string
  description: string | null
  price: number
  category: string | null
  photos: ApiPhoto[]
  badge: string | null
  // Symfony теперь отдает поле с материалом рамы.
  frameMaterial?: string | null
  // На случай если где-то еще остался старый сериализатор.
  mood?: string | null
  inStock: boolean
}

export interface ApiBrand {
  id: number
  slug: string
  name: string
  logoUrl: string | null
  productsCount: number
}

export interface ApiCategory {
  id: number
  slug: string
  name: string
  description: string | null
  productsCount: number
}

interface PaginatedResponse {
  items: ApiProduct[]
  total: number
  page: number
  pages: number
}

interface BrandsResponse {
  items: ApiBrand[]
}

interface CategoriesResponse {
  items: ApiCategory[]
}

// Transform API product to our Product type
function apiToProduct(p: ApiProduct): Product {
  // Symfony provides photos, but React UI expects `variants` + `images`.
  // Backend provides: mini/thumb/detail/original.
  // For catalog we prefer `detail`, while for product detail page we want `original`.
  const detailImages =
    (p.photos ?? [])
      .map((ph) => ph.detail || ph.original || ph.thumb || ph.mini)
      .filter(Boolean) ?? []

  const originalImages =
    (p.photos ?? [])
      .map((ph) => ph.original || ph.detail || ph.thumb || ph.mini)
      .filter(Boolean) ?? []

  const normalizedBadge = (p.badge ?? '').toLowerCase()
  const badges: ('new' | 'hit')[] = []
  if (normalizedBadge.includes('новин')) badges.push('new')
  if (normalizedBadge.includes('хит')) badges.push('hit')

  const rawFrameMaterial = p.frameMaterial ?? p.mood ?? null
  const normalizedFrameMaterial: Product['frameMaterial'] = (() => {
    if (!rawFrameMaterial) return 'carbon'
    const v = rawFrameMaterial.toLowerCase()

    if (v.includes('алю') || v === 'aluminum') return 'aluminum'
    if (v.includes('сталь') || v === 'steel') return 'steel'
    if (v.includes('карбон') || v.includes('carbon')) return 'carbon'

    return 'carbon'
  })()

  return {
    id: String(p.id),
    // React routing expects `slug` separately; Symfony uses `id` as slug.
    slug: String(p.id),
    name: p.name,
    // Brand info is not present in this API response, so keep UI working.
    brand: 'seka',
    category: (p.category as Product['category']) ?? 'road',
    description: p.description ?? '',
    frameMaterial: normalizedFrameMaterial,
    weight: undefined,
    price: p.price,
    priceOnRequest: false,
    // Used mostly on listing cards.
    images: detailImages,
    badges,
    variants: [
      {
        id: `${p.id}-default`,
        color: 'default',
        colorHex: '#3b82f6',
        // Used on the product page gallery.
        images: originalImages,
        stock: p.inStock ? 10 : 0,
        price: p.price,
      },
    ],
    specs: [],
    isNew: badges.includes('new'),
    isFeatured: badges.includes('hit'),
    isActive: true,
  }
}

function apiToBrand(b: ApiBrand): Brand {
  // UI `Brand` — это union строк с slug-ами, а не объект.
  return b.slug as Brand
}

function apiToCategory(c: ApiCategory): Category {
  // UI `Category` — это union строк с slug-ами, а не объект.
  return c.slug as Category
}

// Hooks
export function useProducts(params?: Record<string, string>, initialPage = 1) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(initialPage)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)

  const key = params ? JSON.stringify(params) : ''

  useEffect(() => {
    // When filters change, reset back to the first page.
    setPage(1)
  }, [key])

  useEffect(() => {
    setLoading(true)
    setError(null)
    const p = params ? { ...params } : {}
    p.page = String(page)
    const qs = '?' + new URLSearchParams(p).toString()
    apiFetch<PaginatedResponse>(`/api/products${qs}`)
      .then((data) => {
        setProducts(data.items.map(apiToProduct))
        setPages(data.pages)
        setTotal(data.total)
      })
      .catch(() => {
        setProducts([])
        setError('Не удалось загрузить товары')
      })
      .finally(() => setLoading(false))
  }, [key, page])

  return { products, loading, error, page, pages, total, setPage }
}

export function useProduct(slug: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    setError(null)
    apiFetch<ApiProduct>(`/api/products/${slug}`)
      .then((data) => setProduct(apiToProduct(data)))
      .catch(() => {
        setProduct(null)
        setError('Товар не найден')
      })
      .finally(() => setLoading(false))
  }, [slug])

  return { product, loading, error }
}

export function useBrands() {
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    apiFetch<BrandsResponse>('/api/brands')
      .then((data) => setBrands(data.items.map(apiToBrand)))
      .catch(() => {
        setBrands([])
        setError('Не удалось загрузить бренды')
      })
      .finally(() => setLoading(false))
  }, [])

  return { brands, loading, error }
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    apiFetch<CategoriesResponse>('/api/categories')
      .then((data) => setCategories(data.items.map(apiToCategory)))
      .catch(() => {
        setCategories([])
        setError('Не удалось загрузить категории')
      })
      .finally(() => setLoading(false))
  }, [])

  return { categories, loading, error }
}

// API methods
export const api = {
  getProducts: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : ''
    return apiFetch<PaginatedResponse>(`/api/products${qs}`)
  },

  getProduct: (slug: string) => apiFetch<ApiProduct>(`/api/products/${slug}`),

  getBrands: () => apiFetch<BrandsResponse>('/api/brands'),

  getCategories: () => apiFetch<CategoriesResponse>('/api/categories'),

  getRelatedProducts: (slug: string) =>
    apiFetch<{ items: ApiProduct[] }>(`/api/products/${slug}/related`),

  createOrder: (data: Record<string, unknown>) =>
    apiFetch<{ orderId: string; status: string; totalAmount: number }>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
}

// Backwards-compatible named export used by `ContactFormSection`.
// Internally this maps to the already-implemented `api.createOrder`.
export async function submitOrder(data: Record<string, unknown>) {
  return api.createOrder(data)
}
