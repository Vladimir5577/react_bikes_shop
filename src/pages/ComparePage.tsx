import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { mockProducts } from '@/lib/mockData';
import { Product } from '@/types';

const MAX_COMPARE = 3;

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽';
}

export default function ComparePage() {
  const [selected, setSelected] = useState<Product[]>([]);
  const [search, setSearch] = useState('');

  const filtered = mockProducts.filter(
    (p) =>
      p.isActive &&
      !selected.find((s) => s.id === p.id) &&
      (search === '' || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.includes(search.toLowerCase()))
  );

  const addProduct = (p: Product) => {
    if (selected.length < MAX_COMPARE) setSelected([...selected, p]);
  };

  const removeProduct = (id: string) => {
    setSelected(selected.filter((p) => p.id !== id));
  };

  const specGroups = Array.from(new Set(selected.flatMap((p) => p.specs.map((s) => s.groupName))));

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-28 md:pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="py-12 border-b border-[var(--border)] mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-2">Сравнение</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold">Сравнить велосипеды</h1>
          </div>

          {selected.length > 0 && (
            <div className="mb-10">
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${selected.length}, 1fr)` }}>
                <div />
                {selected.map((p) => (
                  <div key={p.id} className="relative p-4 border border-[var(--border)] rounded-2xl">
                    <button onClick={() => removeProduct(p.id)} className="absolute top-3 right-3 p-1 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                    <div className="aspect-[4/3] relative bg-[var(--bg-secondary)] rounded-xl overflow-hidden mb-3">
                      {p.images[0] && <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />}
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] mb-1">{p.brand.toUpperCase()}</p>
                    <Link to={`/catalog/${p.brand}/${p.slug}`} className="font-heading font-semibold text-sm hover:text-[var(--accent)] transition-colors">{p.name}</Link>
                    <p className="text-sm font-bold mt-1">{p.priceOnRequest ? 'Цена по звонку' : formatPrice(p.price)}</p>
                  </div>
                ))}
              </div>

              {specGroups.map((group) => (
                <div key={group} className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3 mt-6">{group}</p>
                  {Array.from(new Set(selected.flatMap((p) => p.specs.filter((s) => s.groupName === group).map((s) => s.name)))).map((specName) => (
                    <div key={specName} className="grid border-b border-[var(--border)] py-2 items-center" style={{ gridTemplateColumns: `200px repeat(${selected.length}, 1fr)` }}>
                      <p className="text-xs text-[var(--text-muted)]">{specName}</p>
                      {selected.map((p) => {
                        const spec = p.specs.find((s) => s.groupName === group && s.name === specName);
                        return <p key={p.id} className="text-xs font-medium">{spec ? spec.value : '—'}</p>;
                      })}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {selected.length < MAX_COMPARE && (
            <div className="mb-10">
              <p className="text-sm font-semibold mb-3">Добавить велосипед для сравнения ({selected.length}/{MAX_COMPARE})</p>
              <input
                type="text"
                placeholder="Поиск по названию или бренду..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-md px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] mb-4"
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {filtered.slice(0, 12).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => addProduct(p)}
                    className="text-left p-3 border border-[var(--border)] rounded-2xl hover:border-[var(--accent)] transition-colors"
                  >
                    <div className="aspect-[4/3] relative bg-[var(--bg-secondary)] rounded-xl overflow-hidden mb-2">
                      {p.images[0] && <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />}
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] mb-0.5">{p.brand.toUpperCase()}</p>
                    <p className="text-xs font-semibold leading-snug">{p.name}</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{p.priceOnRequest ? 'Цена по звонку' : formatPrice(p.price)}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {selected.length === 0 && (
            <div className="text-center py-24 text-[var(--text-muted)]">
              <p className="text-lg font-semibold mb-2">Выберите велосипеды для сравнения</p>
              <p className="text-sm">Можно сравнить до {MAX_COMPARE} моделей одновременно.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
