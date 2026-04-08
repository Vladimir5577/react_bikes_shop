import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, ProductVariant } from '@/types';
import { useCartStore } from '@/lib/cartStore';
import TelegramButton from '@/components/TelegramButton';

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽';
}

const categoryLabels: Record<string, string> = {
  road: 'Шоссейный',
  gravel: 'Гравел',
  mtb: 'Горный',
  tt: 'Time Trial',
  ebike: 'E-Bike',
  fullsuspension: 'Двухподвес',
  frame: 'Рама',
  accessories: 'Аксессуары',
};

export default function ProductInfo({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useNavigate();

  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorHex, v])).values()
  );

  const [activeColor, setActiveColor] = useState<ProductVariant>(product.variants[0]);
  const [activeSize, setActiveSize] = useState<string | undefined>(
    product.variants[0].size
  );
  const [added, setAdded] = useState(false);

  const sizesForColor = product.variants
    .filter((v) => v.colorHex === activeColor.colorHex && v.size)
    .map((v) => v.size as string);

  const selectedVariant =
    product.variants.find(
      (v) => v.colorHex === activeColor.colorHex && v.size === activeSize
    ) ?? activeColor;

  const price = selectedVariant.price ?? product.price;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      quantity: 1,
      productName: product.name,
      variantLabel: [
        activeColor.color,
        activeSize,
      ]
        .filter(Boolean)
        .join(', '),
      price,
      image: selectedVariant.images[0] ?? product.images[0] ?? '',
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Brand + category */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
          {product.brand.toUpperCase()}
        </span>
        <span className="text-xs text-[var(--text-muted)]">
          {categoryLabels[product.category] ?? product.category}
        </span>
        {product.weight && (
          <span className="text-xs text-[var(--text-muted)]">
            · {product.weight} г
          </span>
        )}
      </div>

      {/* Name */}
      <h1 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
        {product.name}
      </h1>

      {/* Price */}
      <div>
        {product.priceOnRequest ? (
          <p className="font-heading text-2xl font-semibold text-[var(--text-muted)]">
            Цена по звонку
          </p>
        ) : (
          <p className="font-heading text-3xl font-bold">
            {formatPrice(price)}
          </p>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
        {product.description}
      </p>

      {/* Color selector */}
      {uniqueColors.length > 1 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
            Цвет: <span className="text-[var(--text)] normal-case tracking-normal font-normal">{activeColor.color}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {uniqueColors.map((v) => (
              <button
                key={v.colorHex}
                title={v.color}
                onClick={() => {
                  setActiveColor(v);
                  const firstSize = product.variants.find(
                    (pv) => pv.colorHex === v.colorHex && pv.size
                  )?.size;
                  setActiveSize(firstSize);
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all ${
                  activeColor.colorHex === v.colorHex
                    ? 'border-[var(--accent)] text-[var(--text)] font-medium'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)]'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                  style={{ backgroundColor: v.colorHex }}
                />
                {v.color}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size selector */}
      {sizesForColor.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
            Размер рамы
          </p>
          <div className="flex flex-wrap gap-2">
            {sizesForColor.map((size) => {
              const variant = product.variants.find(
                (v) => v.colorHex === activeColor.colorHex && v.size === size
              );
              const inStock = variant && variant.stock > 0;
              return (
                <button
                  key={size}
                  disabled={!inStock}
                  onClick={() => setActiveSize(size)}
                  className={`w-12 h-10 rounded-xl border text-sm font-medium transition-all ${
                    activeSize === size
                      ? 'border-[var(--accent)] text-[var(--text)] bg-[var(--accent)]/10'
                      : inStock
                      ? 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)]'
                      : 'border-[var(--border)] text-[var(--border)] cursor-not-allowed line-through'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        {!product.priceOnRequest ? (
          <button
            onClick={handleAddToCart}
            className={`btn-accent flex-1 py-3.5 rounded-xl font-heading font-semibold text-sm ${
              added
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--accent)] text-white'
            }`}
          >
            {added ? 'Добавлено ✓' : 'В корзину'}
          </button>
        ) : null}
        <TelegramButton label="Написать менеджеру" className="flex-1 justify-center py-3.5 rounded-xl" />
      </div>

      {/* Stock note */}
      {selectedVariant.stock <= 2 && selectedVariant.stock > 0 && (
        <p className="text-xs text-amber-500">
          Осталось {selectedVariant.stock} шт. — торопитесь!
        </p>
      )}
    </div>
  );
}
