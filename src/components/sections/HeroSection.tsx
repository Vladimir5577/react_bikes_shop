import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import TelegramButton from '@/components/TelegramButton';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--bg)] pt-16 pb-20 md:pb-0">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, var(--accent) 0%, transparent 70%)', opacity: 0.06 }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 40% at 80% 80%, var(--accent) 0%, transparent 60%)', opacity: 0.04 }} />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-6">
            Официальный представитель · SEKA · Java · Twitter · Cycplus
          </p>

          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6">
            Велосипеды
            <br />
            <span className="text-[var(--accent)]">нового уровня</span>
          </h1>

          <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-10 leading-relaxed">
            Карбоновые шоссейные, гравийные и горные велосипеды премиальных брендов.
            Санкт-Петербург, доставка по всей России.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/catalog"
              className="btn-accent px-8 py-4 font-semibold rounded-xl text-sm"
            >
              Перейти в каталог
            </Link>
            <TelegramButton label="Написать в Telegram" size="lg" />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-20 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)] z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <span className="text-xs tracking-widest uppercase">Прокрутите</span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--text-muted)] to-transparent" />
      </motion.div>
    </section>
  );
}
