import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mockProducts } from '@/lib/mockData';

export default function FeaturedProductSection() {
  const featured = mockProducts.find((p) => p.isFeatured && p.category === 'gravel') || mockProducts[0];

  return (
    <section className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Выбор редакции</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Флагман <span className="text-[var(--accent)]">SEKA</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--bg)] border border-[var(--border)]">
            {featured.images[0] ? (
              <img src={featured.images[0]} alt={featured.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[var(--bg-secondary)]">
                <span className="text-6xl font-heading font-bold text-[var(--accent)] opacity-20">{featured.brand.toUpperCase()}</span>
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-2">{featured.brand.toUpperCase()}</p>
            <h3 className="font-heading text-3xl md:text-4xl font-bold mb-4">{featured.name}</h3>
            <p className="text-base text-[var(--text-muted)] leading-relaxed mb-6">{featured.description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to={`/catalog/${featured.brand}/${featured.slug}`} className="btn-accent px-6 py-3 rounded-xl font-semibold text-sm text-center">Подробнее</Link>
              <Link to="/catalog" className="px-6 py-3 rounded-xl font-semibold text-sm border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] transition-colors text-center">Весь каталог</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
