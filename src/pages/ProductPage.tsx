import { useParams } from 'react-router-dom'
import { useProduct } from '@/lib/api'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import ProductSpecs from '@/components/product/ProductSpecs'

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const { product, loading, error } = useProduct(slug)

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-16 pb-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              <div className="aspect-square rounded-2xl bg-[var(--bg-secondary)] animate-pulse" />
              <div className="space-y-4">
                <div className="h-8 bg-[var(--bg-secondary)] rounded animate-pulse" />
                <div className="h-6 bg-[var(--bg-secondary)] rounded animate-pulse w-1/2" />
                <div className="h-24 bg-[var(--bg-secondary)] rounded animate-pulse" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-16 pb-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold mb-4">Товар не найден</h1>
            <a href="/catalog" className="text-[var(--accent)] hover:underline">Вернуться в каталог</a>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12">
            <ProductGallery product={product} />
            <ProductInfo product={product} />
          </div>
          <ProductSpecs product={product} />
        </div>
      </main>
      <Footer />
    </>
  )
}
