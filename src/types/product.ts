export type Brand = 'seka' | 'java' | 'twitter' | 'cycplus'

export type Category =
  | 'road'
  | 'gravel'
  | 'mtb'
  | 'tt'
  | 'ebike'
  | 'frame'
  | 'fullsuspension'
  | 'accessories'

export type FrameMaterial = 'carbon' | 'aluminum' | 'steel'

export interface ProductVariant {
  id: string
  color: string
  colorHex: string
  size?: string
  configuration?: string
  price?: number
  images: string[]
  stock: number
}

export interface ProductSpec {
  groupName: string
  name: string
  value: string
  sortOrder: number
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: Brand
  category: Category
  description: string
  frameMaterial: FrameMaterial
  weight?: number
  price: number
  priceOnRequest: boolean
  images: string[]
  badges: ('new' | 'hit')[]
  variants: ProductVariant[]
  specs: ProductSpec[]
  isNew: boolean
  isFeatured: boolean
  isActive: boolean
}
