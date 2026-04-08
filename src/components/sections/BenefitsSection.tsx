import { motion } from 'framer-motion';

const benefits = [
  { num: '5+', label: 'Лет на рынке' },
  { num: '1000+', label: 'Довольных клиентов' },
  { num: '4', label: 'Официальных бренда' },
  { num: '24', label: 'Месяца гарантии' },
];

export default function BenefitsSection() {
  return (
    <section className="py-24 px-6 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Преимущества</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Почему мы</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <motion.div key={b.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }} viewport={{ once: true }} className="text-center">
              <p className="font-heading text-5xl md:text-6xl font-bold text-[var(--accent)] mb-2">{b.num}</p>
              <p className="text-sm text-[var(--text-muted)] uppercase tracking-widest">{b.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
