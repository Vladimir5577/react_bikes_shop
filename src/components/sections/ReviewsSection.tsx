import { motion } from 'framer-motion';

const reviews = [
  { name: 'Алексей П.', text: 'SEKA SPEAR — лучший велосипед в моей жизни. Карбон просто космос!', rating: 5 },
  { name: 'Дмитрий К.', text: 'Java Siluro 3 за свои деньги топ. Итальянский дизайн в деле.', rating: 5 },
  { name: 'Сергей В.', text: 'Twitter Storm для эндуро — то что нужно. Рама держит удар.', rating: 5 },
];

export default function ReviewsSection() {
  return (
    <section className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Отзывы</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Что говорят клиенты</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }} viewport={{ once: true }} className="p-6 bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl">
              <div className="flex gap-1 mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                ))}
              </div>
              <p className="text-sm text-[var(--text)] leading-relaxed mb-4">"{r.text}"</p>
              <p className="text-xs font-semibold text-[var(--text-muted)]">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
