import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, ProductVariant } from '@/types';

export default function ProductGallery({ product }: { product: Product }) {
  const [activeVariant, setActiveVariant] = useState<ProductVariant>(product.variants[0]);
  const [activeIndex, setActiveIndex] = useState(0);

  const images = activeVariant.images.length ? activeVariant.images : product.images;
  const currentImage = images[activeIndex] || images[0];

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeVariant.id}-${activeIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            {currentImage ? (
              <img
                src={currentImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${activeVariant.colorHex}22 0%, ${activeVariant.colorHex}55 100%)` }}
              >
                <span className="text-8xl font-heading font-bold tracking-tighter opacity-10 select-none">
                  {product.brand.toUpperCase()}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2 z-10">
          {product.badges.includes('new') && (
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-[var(--accent)] text-[var(--bg)] rounded-md">
              Новинка
            </span>
          )}
          {product.badges.includes('hit') && (
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-[var(--text)] text-[var(--bg)] rounded-md">
              Хит
            </span>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                activeIndex === i
                  ? 'border-[var(--accent)]'
                  : 'border-[var(--border)] hover:border-[var(--text-muted)]'
              }`}
            >
              <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Color selector */}
      {product.variants.length > 1 && (
        <div className="flex flex-wrap gap-3 pt-2">
          {Array.from(new Map(product.variants.map((v) => [v.colorHex, v])).values()).map((v) => (
            <button
              key={v.colorHex}
              onClick={() => { setActiveVariant(v); setActiveIndex(0); }}
              title={v.color}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all ${
                activeVariant.colorHex === v.colorHex
                  ? 'border-[var(--accent)] text-[var(--text)]'
                  : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)]'
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: v.colorHex }}
              />
              {v.color}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
