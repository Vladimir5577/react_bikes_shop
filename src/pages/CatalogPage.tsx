import { useSearchParams } from 'react-router-dom'
import { useProducts } from '@/lib/api'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CatalogFilters from '@/components/catalog/CatalogFilters'
import MobileCatalogFilters from '@/components/catalog/MobileCatalogFilters'
import ProductCard from '@/components/catalog/ProductCard'

export default function CatalogPage() {
  const [searchParams] = useSearchParams()
  const initialPage = Number(searchParams.get('page')) || 1

  // Build API params from URL search params
  const params: Record<string, string> = {}
  const brand = searchParams.get('brand')
  const category = searchParams.get('category')
  const sort = searchParams.get('sort')
  const minPrice = searchParams.get('minPrice')
  const maxPrice = searchParams.get('maxPrice')

  if (brand) params.brand = brand
  if (category) params.category = category
  if (sort) params.sort = sort
  if (minPrice) params.minPrice = minPrice
  if (maxPrice) params.maxPrice = maxPrice

  const { products, loading, error, pages, total, page, setPage } = useProducts(params, initialPage)

  const currentPage = page || 1

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-28 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="py-8 md:py-12 border-b border-[var(--border)] mb-6 md:mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-2">Каталог</p>
            <h1 className="font-heading text-3xl md:text-5xl font-bold">Все велосипеды</h1>
          </div>

          <MobileCatalogFilters />

          <div className="flex gap-6 md:gap-10">
            <div className="hidden lg:block w-56 shrink-0">
              <div className="sticky top-24">
                <CatalogFilters />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              {loading ? (
                <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 md:gap-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="aspect-[4/3] rounded-2xl bg-[var(--bg-secondary)] animate-pulse" />
                  ))}
                </div>
              ) : error ? (
                <div className="py-24 text-center">
                  <p className="text-lg text-[var(--text-muted)] mb-6">{error}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="px-6 py-3 btn-accent rounded-xl font-semibold text-sm"
                  >
                    Попробовать снова
                  </button>
                </div>
              ) : products.length === 0 ? (
                <div className="py-24 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="11" y1="4" x2="11" y2="4" />
                    </svg>
                  </div>
                  <p className="font-heading text-2xl font-semibold mb-2">Ничего не найдено</p>
                  <p className="text-sm text-[var(--text-muted)] mb-6">Попробуйте изменить фильтры или сбросить их</p>
                  <a href="/catalog" className="inline-flex items-center gap-2 px-6 py-3 btn-accent rounded-xl font-semibold text-sm">
                    Сбросить все фильтры
                  </a>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-sm text-[var(--text-muted)]">
                      {total} {total === 1 ? 'товар' : total < 5 ? 'товара' : 'товаров'}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 md:gap-6">
                    {products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {pages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-12">
                      <button
                        onClick={() => {
                          const newPage = Math.max(1, currentPage - 1)
                          setPage(newPage)
                        }}
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-xl border border-[var(--border)] disabled:opacity-50 disabled:cursor-not-allowed hover:border-[var(--accent)] transition-colors"
                      >
                        ← Назад
                      </button>
                      <span className="text-sm text-[var(--text-muted)]">
                        Страница {currentPage} из {pages}
                      </span>
                      <button
                        onClick={() => {
                          const newPage = Math.min(pages, currentPage + 1)
                          setPage(newPage)
                        }}
                        disabled={currentPage === pages}
                        className="px-4 py-2 rounded-xl border border-[var(--border)] disabled:opacity-50 disabled:cursor-not-allowed hover:border-[var(--accent)] transition-colors"
                      >
                        Вперёд →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
