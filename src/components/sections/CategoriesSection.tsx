import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = [
  { slug: 'road', label: 'Шоссейные', description: 'Лёгкие и скоростные для асфальта', brands: 'Twitter · Java' },
  { slug: 'gravel', label: 'Гравел', description: 'Универсальные — асфальт и грунт', brands: 'Twitter · Java · SEKA' },
  { slug: 'mtb', label: 'Горные', description: 'Внедорожный MTB для любого рельефа', brands: 'Twitter' },
  { slug: 'tt', label: 'Time Trial', description: 'Аэродинамика и скорость для соревнований', brands: 'Java' },
  { slug: 'ebike', label: 'E-Bike', description: 'Электро, карбоновая рама, MTB', brands: 'Twitter' },
  { slug: 'frame', label: 'Рамы SEKA', description: 'Карбон Toray T1100/T800 — SPEAR, ROC, Classic', brands: 'SEKA' },
  { slug: 'accessories', label: 'Аксессуары', description: 'GPS-компьютеры, насосы, велоаксессуары', brands: 'Cycplus' },
];

export default function CategoriesSection() {
  return (
    <section id="categories" className="py-24 px-6 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Категории</p>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
              Найдите свой <br />
              <span className="text-[var(--accent)]">велосипед</span>
            </h2>
            <Link to="/catalog" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              Весь каталог <span>→</span>
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <motion.div key={cat.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }}>
              <Link to={`/catalog?category=${cat.slug}`} className="card-hover group flex flex-col h-full p-6 bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl hover:border-[var(--accent)] card-shadow">
                <p className="font-heading text-xl font-semibold mb-1">{cat.label}</p>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">{cat.description}</p>
                <p className="text-xs text-[var(--text-muted)] mt-4 pt-4 border-t border-[var(--border)]">{cat.brands}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 sm:hidden text-center">
          <Link to="/catalog" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
            Весь каталог <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
