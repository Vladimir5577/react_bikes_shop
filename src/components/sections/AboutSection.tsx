import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">О компании</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
            Carbonara Bike — <span className="text-[var(--accent)]">эксперты</span> карбоновых технологий
          </h2>
          <p className="text-base text-[var(--text-muted)] leading-relaxed mb-4">
            Мы официально представляем бренды SEKA, Java, Twitter и Cycplus в России.
            Наша миссия — предоставить российским велосипедистам доступ к премиальным
            карбоновым велосипедам по честным ценам.
          </p>
          <p className="text-base text-[var(--text-muted)] leading-relaxed">
            Санкт-Петербург, 8-я линия В.О., 25. Приезжайте — протестируем, подберём, ответим на вопросы.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="relative aspect-square lg:aspect-auto lg:h-96 rounded-2xl overflow-hidden bg-[var(--bg)] border border-[var(--border)]">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-9xl font-heading font-bold text-[var(--accent)] opacity-10">CB</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
