import { motion } from 'framer-motion';
import { useState } from 'react';
import { submitOrder } from '@/lib/api';

export default function ContactFormSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitOrder({ items: [], name: form.name, email: form.email, phone: '', address: '' });
    setSent(true);
  };

  return (
    <section className="py-24 px-6 bg-[var(--bg)]">
      <div className="max-w-xl mx-auto">
        <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Контакты</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Свяжитесь с нами</h2>
        </motion.div>
        {sent ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl text-center">
            <p className="font-heading text-xl font-semibold mb-2">Спасибо!</p>
            <p className="text-sm text-[var(--text-muted)]">Мы свяжемся с вами в ближайшее время.</p>
          </motion.div>
        ) : (
          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="space-y-4">
            <input type="text" placeholder="Ваше имя" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl focus:outline-none focus:border-[var(--accent)] transition-colors" />
            <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl focus:outline-none focus:border-[var(--accent)] transition-colors" />
            <textarea placeholder="Сообщение" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl focus:outline-none focus:border-[var(--accent)] transition-colors resize-none" />
            <button type="submit" className="w-full btn-accent py-4 rounded-xl font-semibold">Отправить</button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
