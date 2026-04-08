import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽';
}

export default function ProductCard({ product }: { product: Product }) {
  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorHex, v])).values()
  );
  const [activeVariant, setActiveVariant] = useState(product.variants[0]);
  const [hovered, setHovered] = useState(false);

  // Catalog cards should use `product.images` (detail quality),
  // while the product page gallery uses `variants[0].images` (original quality).
  const displayImage =
    hovered && product.images[1]
      ? product.images[1]
      : product.images[0] || activeVariant.images[0];

  return (
    <Link
      to={`/catalog/${product.brand}/${product.slug}`}
      className="group block bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl overflow-hidden hover:border-[var(--accent)] card-shadow transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-[var(--bg-secondary)] overflow-hidden">
        {/* Gradient Background */}
        <div
          className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-40"
          style={{
            background: `radial-gradient(ellipse 120% 80% at 50% 0%, ${activeVariant.colorHex}22 0%, transparent 60%)`,
          }}
        />

        {/* Image or Placeholder */}
        {displayImage ? (
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${activeVariant.colorHex}33 0%, ${activeVariant.colorHex}66 100%)` }}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={activeVariant.colorHex} strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3v18" />
              </svg>
            </div>
          </div>
        )}

        {/* Quick Actions Overlay */}
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-colors transform hover:scale-110"
            title="Быстрый просмотр"
            onClick={(e) => e.preventDefault()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
          <button
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-colors transform hover:scale-110"
            title="В избранное"
            onClick={(e) => e.preventDefault()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {product.badges.includes('new') && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-[var(--accent)] text-[var(--bg)] rounded-md shadow-lg">
              Новинка
            </span>
          )}
          {product.badges.includes('hit') && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-[var(--text)] text-[var(--bg)] rounded-md shadow-lg">
              Хит
            </span>
          )}
        </div>

        {/* Color indicator corner */}
        <div
          className="absolute bottom-0 right-0 w-12 h-12 rounded-tl-2xl"
          style={{ background: `linear-gradient(135deg, transparent 50%, ${activeVariant.colorHex} 50%)` }}
        />
      </div>

      {/* Info */}
      <div className="p-4">
        {/* Brand */}
        <div className="flex items-center justify-between mb-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {product.brand.toUpperCase()}
          </p>
        </div>

        {/* Name */}
        <p className="font-heading font-semibold text-base leading-tight mb-3 line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
          {product.name}
        </p>

        {/* Color swatches */}
        {uniqueColors.length > 1 && (
          <div
            className="flex gap-1.5 mb-3"
            onClick={(e) => e.preventDefault()}
          >
            {uniqueColors.map((v) => (
              <button
                key={v.colorHex}
                title={v.color}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveVariant(v);
                }}
                className={`w-4 h-4 rounded-full border-2 transition-all hover:scale-125 ${
                  activeVariant.colorHex === v.colorHex
                    ? 'border-[var(--accent)] scale-110'
                    : 'border-[var(--border)] hover:border-[var(--text-muted)]'
                }`}
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
          </div>
        )}

        {/* Price Row */}
        <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
          {product.priceOnRequest ? (
            <span className="text-sm font-medium text-[var(--text-muted)]">Цена по звонку</span>
          ) : (
            <span className="font-heading font-semibold text-lg text-[var(--accent)]">
              {formatPrice(product.price)}
            </span>
          )}
          <span className="text-xs text-[var(--text-muted)] font-medium group-hover:translate-x-1 transition-transform">
            Подробнее →
          </span>
        </div>
      </div>
    </Link>
  );
}
