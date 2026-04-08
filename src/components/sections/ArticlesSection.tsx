import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const articles = [
  { title: 'Как выбрать карбоновую раму', desc: 'Гид по материалам и технологиям', category: 'Гид' },
  { title: 'SEKA vs Java: сравнение брендов', desc: 'Что лучше для шоссе?', category: 'Сравнение' },
  { title: 'Обзор Cycplus M2 GPS', desc: 'Тестируем новый велокомпьютер', category: 'Обзор' },
];

export default function ArticlesSection() {
  return (
    <section className="py-24 px-6 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Блог</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Статьи и новости</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }} viewport={{ once: true }}>
              <Link to="/news" className="card-hover group block p-6 bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl hover:border-[var(--accent)]">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-2 block">{a.category}</span>
                <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-[var(--accent)] transition-colors">{a.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{a.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/news" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
            Все статьи <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
