import { motion } from 'framer-motion';
import { useState } from 'react';

const faqs = [
  { q: 'Как оформить заказ?', a: 'Позвоните нам или напишите в Telegram. Менеджер поможет с подбором и оформлением.' },
  { q: 'Есть ли гарантия?', a: 'Да, 24 месяца на раму и карбоновые компоненты всех брендов.' },
  { q: 'Доставляете по России?', a: 'Да, отправляем СДЭК, Деловыми Линиями или транспортной компанией на выбор.' },
  { q: 'Можно ли протестировать велосипед?', a: 'Да, в нашем шоуруме в Санкт-Петербурге можно протестировать любую модель.' },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-3xl mx-auto">
        <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">FAQ</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Частые вопросы</h2>
        </motion.div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div key={faq.q} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05 }} viewport={{ once: true }}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left p-6 bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl hover:border-[var(--accent)] transition-colors">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-heading font-semibold">{faq.q}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transform transition-transform ${open === i ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9" /></svg>
                </div>
                {open === i && <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed">{faq.a}</p>}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
