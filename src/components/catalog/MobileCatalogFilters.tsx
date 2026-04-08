import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const mainCategories = [
  {
    id: 'bikes',
    label: 'Велосипеды',
    icon: '🚴',
    accentColor: 'var(--accent)',
    subcategories: [
      { value: 'road', label: 'Шоссейные', icon: '🛣️' },
      { value: 'gravel', label: 'Гравел', icon: '🌄' },
      { value: 'mtb', label: 'Горные', icon: '⛰️' },
      { value: 'tt', label: 'Time Trial', icon: '⏱️' },
      { value: 'ebike', label: 'E-Bike', icon: '⚡' },
      { value: 'fullsuspension', label: 'Двухподвес', icon: '🔧' },
    ],
  },
  {
    id: 'frames',
    label: 'Рамы',
    icon: '🔷',
    accentColor: '#3b82f6',
    subcategories: [
      { value: 'frame_road', label: 'Шоссейные', icon: '🛣️' },
      { value: 'frame_gravel', label: 'Гравел', icon: '🌄' },
      { value: 'frame_tt', label: 'Time Trial', icon: '⏱️' },
      { value: 'frame_classic', label: 'Классические', icon: '📐' },
    ],
  },
  {
    id: 'equipment',
    label: 'Оборудование',
    icon: '🏋️',
    accentColor: '#22c55e',
    subcategories: [
      { value: 'trainers', label: 'Велостанки', icon: '📺' },
      { value: 'accessories', label: 'Аксессуары', icon: '🔧' },
    ],
  },
];

const brands = [
  { value: 'seka', label: 'SEKA', color: '#b3ff00' },
  { value: 'java', label: 'Java', color: '#cc2200' },
  { value: 'twitter', label: 'Twitter', color: '#1d9bf0' },
  { value: 'cycplus', label: 'Cycplus', color: '#f59e0b' },
];

const sortOptions = [
  { value: 'newest', label: 'Новинки' },
  { value: 'price_asc', label: 'Сначала дешевле' },
  { value: 'price_desc', label: 'Сначала дороже' },
  { value: 'name_asc', label: 'По названию' },
];

export default function MobileCatalogFilters() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const currentCategory = searchParams.get('category') ?? '';
  const currentSort = searchParams.get('sort') ?? 'newest';
  const currentBrand = searchParams.get('brand') ?? '';

  const activeMainCategory = (() => {
    if (!currentCategory) return 'bikes';
    for (const cat of mainCategories) {
      if (cat.subcategories.some((s) => s.value === currentCategory)) {
        return cat.id;
      }
    }
    return 'bikes';
  })();

  const [expandedCategory, setExpandedCategory] = useState<string | null>(activeMainCategory);
  const [expandedBrands, setExpandedBrands] = useState(false);

  const selectSubcategory = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('category', value);
    params.delete('page');
    navigate(`/catalog?${params.toString()}`);
  };

  const selectBrand = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('brand', value);
    params.delete('page');
    navigate(`/catalog?${params.toString()}`);
  };

  const setSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', value);
    navigate(`/catalog?${params.toString()}`);
  };

  const clearFilters = () => navigate('/catalog');

  return (
    <div className="lg:hidden mb-6 space-y-4">
      <div className="space-y-2">
        {mainCategories.map((cat) => (
          <div key={cat.id} className="rounded-2xl border border-[var(--border)] overflow-hidden">
            <button
              onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)}
              className={`w-full flex items-center justify-between p-4 transition-colors ${activeMainCategory === cat.id ? 'bg-[var(--bg-secondary)]' : 'hover:bg-[var(--bg-secondary)]'}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{cat.icon}</span>
                <span className={`font-semibold ${activeMainCategory === cat.id ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'}`}>{cat.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {activeMainCategory === cat.id && (<motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.accentColor }} />)}
                <motion.svg animate={{ rotate: expandedCategory === cat.id ? 180 : 0 }} transition={{ duration: 0.2 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-muted)]"><polyline points="6 9 12 15 18 9" /></motion.svg>
              </div>
            </button>

            <AnimatePresence>
              {expandedCategory === cat.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                  <div className="p-3 pt-0 space-y-1.5">
                    {cat.subcategories.map((sub) => (
                      <button
                        key={sub.value}
                        onClick={() => selectSubcategory(sub.value)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${currentCategory === sub.value ? 'text-[var(--bg)]' : 'hover:bg-[var(--bg-secondary)]'}`}
                        style={{ backgroundColor: currentCategory === sub.value ? cat.accentColor : undefined }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{sub.icon}</span>
                          <span className="font-medium">{sub.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        <div className="rounded-2xl border border-[var(--border)] overflow-hidden">
          <button onClick={() => setExpandedBrands(!expandedBrands)} className="w-full flex items-center justify-between p-4 hover:bg-[var(--bg-secondary)] transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-xl">🏷️</span>
              <span className={`font-semibold ${currentBrand ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'}`}>Бренд</span>
              {currentBrand && (<span className="text-xs px-2 py-1 rounded-full bg-[var(--accent)] text-[var(--bg)] font-medium">{brands.find((b) => b.value === currentBrand)?.label}</span>)}
            </div>
            <motion.svg animate={{ rotate: expandedBrands ? 180 : 0 }} transition={{ duration: 0.2 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-muted)]"><polyline points="6 9 12 15 18 9" /></motion.svg>
          </button>

          <AnimatePresence>
            {expandedBrands && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                <div className="p-3 pt-0 space-y-1.5">
                  {brands.map((brand) => (
                    <button
                      key={brand.value}
                      onClick={() => selectBrand(brand.value)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${currentBrand === brand.value ? 'bg-[var(--bg-secondary)]' : 'hover:bg-[var(--bg-secondary)]'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-4 h-4 rounded-full border border-[var(--border)]" style={{ backgroundColor: brand.color }} />
                        <span className={`font-medium ${currentBrand === brand.value ? 'text-[var(--text)] font-semibold' : 'text-[var(--text-muted)]'}`}>{brand.label}</span>
                      </div>
                      {currentBrand === brand.value && (<motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full bg-[var(--accent)]" />)}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative">
        <select
          value={currentSort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all cursor-pointer appearance-none shadow-sm"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center', paddingRight: '44px' }}
        >
          {sortOptions.map((opt) => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}
        </select>
      </div>

      {(currentCategory || currentBrand) && (
        <button onClick={clearFilters} className="w-full py-3 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors underline underline-offset-4">
          Сбросить фильтры
        </button>
      )}
    </div>
  );
}
