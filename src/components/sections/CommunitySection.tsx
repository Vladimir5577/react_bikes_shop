import { motion } from 'framer-motion';

export default function CommunitySection() {
  return (
    <section className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Сообщество</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Присоединяйтесь к <span className="text-[var(--accent)]">комьюнити</span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto mb-8">
            Telegram-канал Carbonara Bike — новости, тесты, мероприятия, живое общение велосипедистов.
          </p>
          <a href="https://t.me/CarbonaraBike" target="_blank" rel="noopener noreferrer" className="btn-accent inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.668l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.891z"/></svg>
            Подписаться на Telegram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
