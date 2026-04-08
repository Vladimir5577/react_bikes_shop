'use client';

import { useSearchParams, useNavigate } from 'react-router-dom';
import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categoryGroups = [
  {
    title: 'Велосипеды',
    icon: '🚴',
    accentColor: 'var(--accent)',
    categories: [
      { value: 'road', label: 'Шоссейные', icon: '🛣️' },
      { value: 'gravel', label: 'Гравел', icon: '🌄' },
      { value: 'mtb', label: 'Горные', icon: '⛰️' },
      { value: 'tt', label: 'Time Trial', icon: '⏱️' },
      { value: 'ebike', label: 'E-Bike', icon: '⚡' },
      { value: 'fullsuspension', label: 'Двухподвес', icon: '🔧' },
    ],
  },
  {
    title: 'Рамы',
    icon: '🔷',
    accentColor: '#3b82f6',
    categories: [
      { value: 'frame_road', label: 'Шоссейные', icon: '🛣️' },
      { value: 'frame_gravel', label: 'Гравел', icon: '🌄' },
      { value: 'frame_tt', label: 'Time Trial', icon: '⏱️' },
      { value: 'frame_classic', label: 'Классические', icon: '📐' },
    ],
  },
  {
    title: 'Оборудование',
    icon: '🏋️',
    accentColor: '#22c55e',
    categories: [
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

function FilterGroup({
  title,
  options,
  paramKey,
  selected,
  onChange,
  icon,
  accentColor,
  isBrands = false,
}: {
  title: string;
  options: { value: string; label: string; icon?: string; color?: string }[];
  paramKey: string;
  selected: string[];
  onChange: (key: string, value: string) => void;
  icon?: string;
  accentColor?: string;
  isBrands?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="mb-6 last:mb-0">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between mb-3 group"
      >
        <div className="flex items-center gap-2">
          {icon && <span className="text-lg">{icon}</span>}
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors">
            {title}
          </p>
        </div>
        <motion.svg
          animate={{ rotate: isExpanded ? 0 : -90 }}
          transition={{ duration: 0.2 }}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:text-[var(--accent)] transition-colors"
        >
          <polyline points="6 9 12 15 18 9" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-1.5 pb-2">
              {options.map((opt) => {
                const isSelected = selected.includes(opt.value);
                return (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 cursor-pointer group py-2 px-3 rounded-xl transition-all duration-200 ${
                      isSelected
                        ? 'bg-[var(--bg-secondary)]'
                        : 'hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <div className="relative w-5 h-5 shrink-0">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onChange(paramKey, opt.value)}
                        className="peer w-5 h-5 rounded-md border-2 border-[var(--border)] accent-[var(--accent)] cursor-pointer appearance-none checked:border-[var(--accent)] checked:bg-[var(--accent)] transition-all duration-200"
                      />
                      {isSelected && (
                        <motion.svg
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 w-5 h-5 pointer-events-none"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M5.5 10.5l3 3 6-6.5"
                            stroke="var(--bg)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </motion.svg>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-1">
                      {opt.icon && <span className="text-base">{opt.icon}</span>}
                      <span
                        className={`text-sm transition-colors ${
                          isSelected
                            ? 'text-[var(--text)] font-semibold'
                            : 'text-[var(--text-muted)] group-hover:text-[var(--text)]'
                        }`}
                      >
                        {opt.label}
                      </span>
                    </div>
                    {isBrands && opt.color && (
                      <span
                        className="w-3 h-3 rounded-full border border-[var(--border)]"
                        style={{ backgroundColor: opt.color }}
                      />
                    )}
                    {isSelected && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: accentColor || 'var(--accent)' }}
                      />
                    )}
                  </label>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CatalogFilters() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const getSelected = (key: string): string[] => {
    const val = searchParams.get(key);
    return val ? val.split(',') : [];
  };

  const handleChange = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const current = getSelected(key);
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];

      if (updated.length) {
        params.set(key, updated.join(','));
      } else {
        params.delete(key);
      }
      navigate(`/catalog?${params.toString()}`);
    },
    [searchParams, navigate]
  );

  const hasFilters = ['brand', 'category'].some((k) => searchParams.get(k));

  const clearAll = () => navigate('/catalog');

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          <p className="font-heading font-semibold text-base">Фильтры</p>
        </div>
        {hasFilters && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={clearAll}
            className="text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors font-medium underline underline-offset-2"
          >
            Сбросить
          </motion.button>
        )}
      </div>

      <div className="mb-6">
        {categoryGroups.map((group) => (
          <FilterGroup
            key={group.title}
            title={group.title}
            options={group.categories}
            paramKey="category"
            selected={getSelected('category')}
            onChange={handleChange}
            icon={group.icon}
            accentColor={group.accentColor}
          />
        ))}
      </div>

      <div className="pt-4 border-t border-[var(--border)]">
        <FilterGroup
          title="Бренд"
          options={brands}
          paramKey="brand"
          selected={getSelected('brand')}
          onChange={handleChange}
          icon="🏷️"
          accentColor="var(--accent)"
          isBrands
        />
      </div>
    </aside>
  );
}
