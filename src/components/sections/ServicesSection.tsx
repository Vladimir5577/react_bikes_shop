import { motion } from 'framer-motion';

const services = [
  { title: 'Тест-драйв', desc: 'Попробуйте велосипед перед покупкой' },
  { title: 'Подбор', desc: 'Поможем выбрать под ваши задачи' },
  { title: 'Доставка', desc: 'По России — надёжно и застраховано' },
  { title: 'Сервис', desc: 'Сборка, настройка, гарантия' },
];

export default function ServicesSection() {
  return (
    <section className="py-24 px-6 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Сервис</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Мы предлагаем</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }} viewport={{ once: true }} className="p-6 bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl">
              <h3 className="font-heading text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-[var(--text-muted)]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
