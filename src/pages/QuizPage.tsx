import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const bikeTypes = [
  {
    value: 'road',
    label: 'Шоссейный',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <circle cx="12" cy="36" r="8" />
        <circle cx="36" cy="36" r="8" />
        <path d="M12 36 L20 16 L30 22 L36 36" />
        <path d="M20 16 L28 16" />
        <path d="M28 16 L32 8 L40 8" />
      </svg>
    ),
    desc: 'Для скоростной езды по асфальту',
    features: ['Тонкие колёса', 'Изогнутый руль', 'Лёгкая рама'],
  },
  {
    value: 'gravel',
    label: 'Гравел',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <circle cx="12" cy="36" r="8.5" />
        <circle cx="36" cy="36" r="8.5" />
        <path d="M12 36 L20 16 L30 22 L36 36" />
        <path d="M20 16 L28 16" />
        <path d="M28 16 L34 8 L42 10" />
        <path d="M10 32 L8 28 M14 32 L16 28" />
      </svg>
    ),
    desc: 'Универсал для асфальта и грунта',
    features: ['Широкие покрышки', 'Комфортная посадка', 'Дисковые тормоза'],
  },
  {
    value: 'mtb',
    label: 'Горный (MTB)',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <circle cx="12" cy="36" r="9" />
        <circle cx="36" cy="36" r="9" />
        <path d="M12 36 L22 18 L30 24 L36 36" />
        <path d="M22 18 L28 14 L34 18" />
        <path d="M24 14 L24 8 L32 8" />
      </svg>
    ),
    desc: 'Для бездорожья и горных троп',
    features: ['Амортизация', 'Широкие колёса', 'Прочная рама'],
  },
  {
    value: 'tt',
    label: 'Time Trial',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <circle cx="12" cy="36" r="8" />
        <circle cx="36" cy="36" r="8" />
        <path d="M12 36 L24 18 L36 36" />
        <path d="M24 18 L36 14 L42 14" />
        <path d="M30 14 L30 8 L38 8" />
      </svg>
    ),
    desc: 'Аэродинамика для гонок на время',
    features: ['Аэро рама', 'Лёжаки', 'Интегральный руль'],
  },
];

const heightRanges = [
  { value: 'xs', label: 'до 160 см', size: 'XS / S', range: '150-160 см' },
  { value: 's', label: '160-170 см', size: 'S', range: '160-170 см' },
  { value: 'm', label: '170-180 см', size: 'M / L', range: '170-180 см' },
  { value: 'l', label: '180-190 см', size: 'L / XL', range: '180-190 см' },
  { value: 'xl', label: '190+ см', size: 'XL / XXL', range: '190-200+ см' },
];

const budgetRanges = [
  { value: 'entry', label: 'До 100 000 ₽', icon: '💰', desc: 'Начальный уровень', min: 0, max: 100000 },
  { value: 'mid', label: '100-150 000 ₽', icon: '💎', desc: 'Оптимальный выбор', min: 100000, max: 150000 },
  { value: 'high', label: '150-250 000 ₽', icon: '💍', desc: 'Премиум сегмент', min: 150000, max: 250000 },
  { value: 'top', label: '250 000+ ₽', icon: '🚀', desc: 'Топовые модели', min: 250000, max: Infinity },
];

const experienceLevels = [
  { value: 'beginner', label: 'Новичок', icon: '🌱', desc: 'Первый велосипед или небольшой опыт' },
  { value: 'intermediate', label: 'Любитель', icon: '🚴', desc: 'Регулярно катаюсь 1-2 года' },
  { value: 'advanced', label: 'Опытный', icon: '⚡', desc: 'Катаюсь более 3 лет' },
  { value: 'pro', label: 'Профи', icon: '🏆', desc: 'Участвую в соревнованиях' },
];

const recommendations: Record<string, Record<string, { slug: string; brand: string; name: string; price: number; reason: string }[]>> = {
  road: {
    entry: [
      { slug: '/catalog/java/siluro-3', brand: 'JAVA', name: 'Siluro 3', price: 98000, reason: 'Отличный вход в мир карбоновых шоссейников' },
      { slug: '/catalog/twitter/r10-carbon', brand: 'Twitter', name: 'R10 Carbon', price: 124000, reason: 'Карбоновая рама и надёжные компоненты' },
    ],
    mid: [
      { slug: '/catalog/java/siluro-3', brand: 'JAVA', name: 'Siluro 3', price: 98000, reason: 'Лучшее соотношение цена/качество' },
      { slug: '/catalog/twitter/r10-carbon', brand: 'Twitter', name: 'R10 Carbon', price: 124000, reason: 'Полный карбон и электроника' },
    ],
    high: [
      { slug: '/catalog/java/fuoco', brand: 'JAVA', name: 'FUOCO', price: 245000, reason: 'Флагман с карбоновыми колёсами' },
      { slug: '/catalog/seka/spear', brand: 'SEKA', name: 'SPEAR', price: 210000, reason: 'Топовая карбоновая рама T1100' },
    ],
    top: [
      { slug: '/catalog/seka/exaero-gr', brand: 'SEKA', name: 'EXAERO GR', price: 289000, reason: 'Аэро гравийный флагман' },
      { slug: '/catalog/java/fuoco', brand: 'JAVA', name: 'FUOCO', price: 245000, reason: 'Гоночный шоссейник' },
    ],
  },
  gravel: {
    entry: [
      { slug: '/catalog/twitter/gravel-pro', brand: 'Twitter', name: 'Gravel Pro', price: 132000, reason: 'Надёжный гравел для начала' },
      { slug: '/catalog/java/lava', brand: 'JAVA', name: 'LAVA', price: 118000, reason: 'Универсальный гравел с GRX' },
    ],
    mid: [
      { slug: '/catalog/java/lava', brand: 'JAVA', name: 'LAVA', price: 118000, reason: 'Shimano GRX 12sp для любых дорог' },
      { slug: '/catalog/seka/exaero-gr', brand: 'SEKA', name: 'EXAERO GR', price: 189000, reason: 'Премиальная гравийная рама' },
    ],
    high: [
      { slug: '/catalog/seka/exaero-gr', brand: 'SEKA', name: 'EXAERO GR', price: 189000, reason: 'Топовый карбон T1100' },
      { slug: '/catalog/seka/roc', brand: 'SEKA', name: 'ROC', price: 175000, reason: 'Эндюранс геометрия для комфорта' },
    ],
    top: [
      { slug: '/catalog/seka/exaero-gr', brand: 'SEKA', name: 'EXAERO GR', price: 289000, reason: 'Флагманский гравий' },
      { slug: '/catalog/seka/classic', brand: 'SEKA', name: 'Classic', price: 195000, reason: 'Классическая гравийная геометрия' },
    ],
  },
  mtb: {
    entry: [{ slug: '/catalog/twitter/storm-mtb', brand: 'Twitter', name: 'Storm MTB', price: 145000, reason: 'Карбоновый MTB для старта' }],
    mid: [{ slug: '/catalog/twitter/storm-mtb', brand: 'Twitter', name: 'Storm MTB', price: 145000, reason: 'Полная подвеска и карбон' }],
    high: [
      { slug: '/catalog/twitter/storm-mtb', brand: 'Twitter', name: 'Storm MTB', price: 195000, reason: 'Топовая комплектация для эндуро' },
      { slug: '/catalog/java/saltafossi', brand: 'JAVA', name: 'Saltafossi', price: 220000, reason: 'Двухподвес для агрессивного катания' },
    ],
    top: [
      { slug: '/catalog/java/saltafossi', brand: 'JAVA', name: 'Saltafossi', price: 280000, reason: 'Флагманский двухподвес' },
      { slug: '/catalog/twitter/storm-mtb', brand: 'Twitter', name: 'Storm MTB Pro', price: 245000, reason: 'Профессиональный MTB' },
    ],
  },
  tt: {
    entry: [{ slug: '/catalog/java/vega-tt', brand: 'JAVA', name: 'Vega TT', price: 165000, reason: 'Аэро рама для триатлона' }],
    mid: [{ slug: '/catalog/java/vega-tt', brand: 'JAVA', name: 'Vega TT', price: 185000, reason: 'Интегральный руль и аэродинамика' }],
    high: [{ slug: '/catalog/java/vega-tt', brand: 'JAVA', name: 'Vega TT Pro', price: 245000, reason: 'Топовая группа для гонок' }],
    top: [{ slug: '/catalog/seka/roc', brand: 'SEKA', name: 'ROC TT', price: 295000, reason: 'Флагман для раздельного старта' }],
  },
};

function getSizeByHeight(height: string): string {
  const sizeMap: Record<string, string> = {
    xs: '48-50 см (XS)', s: '51-53 см (S)', m: '54-56 см (M)', l: '57-59 см (L)', xl: '60-62 см (XL)',
  };
  return sizeMap[height] || '54-56 см (M)';
}

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const steps = [
    { id: 'bikeType', title: 'Тип велосипеда' },
    { id: 'height', title: 'Ваш рост' },
    { id: 'budget', title: 'Бюджет' },
    { id: 'experience', title: 'Опыт' },
  ];

  const handleBikeTypeSelect = (value: string) => {
    setAnswers({ ...answers, bikeType: value });
    setStep(1);
  };

  const handleHeightSelect = (value: string) => {
    setAnswers({ ...answers, height: value });
    setStep(2);
  };

  const handleBudgetSelect = (value: string) => {
    setAnswers({ ...answers, budget: value });
    setStep(3);
  };

  const handleExperienceSelect = (value: string) => {
    setAnswers({ ...answers, experience: value });
    setDone(true);
  };

  const reset = () => { setStep(0); setAnswers({}); setDone(false); };

  const getRecommendations = () => {
    const bikeType = answers.bikeType || 'road';
    const budget = answers.budget || 'mid';
    return recommendations[bikeType]?.[budget] || recommendations.road.mid;
  };

  const recommendedBikes = done ? getRecommendations() : [];
  const recommendedSize = answers.height ? getSizeByHeight(answers.height) : null;

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-28 md:pb-24">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
          {!done ? (
            <>
              <div className="flex items-center justify-between mb-12">
                {steps.map((s, i) => (
                  <div key={s.id} className="flex items-center">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all duration-300 ${i <= step ? 'bg-[var(--accent)] text-[var(--bg)]' : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'}`}>
                      {i < step ? (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>) : (i + 1)}
                    </div>
                    {i < steps.length - 1 && (<div className={`w-8 md:w-16 h-0.5 mx-2 transition-colors duration-300 ${i < step ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'}`} />)}
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="step0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Шаг 1 из 4</p>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Какой тип велосипеда вам нужен?</h2>
                    <p className="text-[var(--text-muted)] mb-8">Выберите основной стиль катания</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {bikeTypes.map((type) => (
                        <button key={type.value} onClick={() => handleBikeTypeSelect(type.value)} className="group flex flex-col items-start p-6 rounded-2xl border border-[var(--border)] text-left transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)] hover:-translate-y-1">
                          <div className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors mb-4">{type.icon}</div>
                          <p className="font-heading font-bold text-lg mb-1">{type.label}</p>
                          <p className="text-sm text-[var(--text-muted)] mb-3">{type.desc}</p>
                          <div className="flex flex-wrap gap-1.5">{type.features.map((f) => (<span key={f} className="px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider bg-[var(--bg-secondary)] rounded-md">{f}</span>))}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Шаг 2 из 4</p>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Ваш рост</h2>
                    <p className="text-[var(--text-muted)] mb-8">Подберём правильный размер рамы</p>
                    <div className="space-y-3">
                      {heightRanges.map((range) => (
                        <button key={range.value} onClick={() => handleHeightSelect(range.value)} className="w-full flex items-center justify-between p-5 rounded-2xl border border-[var(--border)] text-left transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)] hover:-translate-y-0.5">
                          <div>
                            <p className="font-heading font-bold text-lg">{range.label}</p>
                            <p className="text-sm text-[var(--text-muted)]">Рекомендуемый размер: <span className="font-semibold text-[var(--text)]">{range.size}</span></p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-[var(--text-muted)]">Размер рамы</p>
                            <p className="font-heading font-semibold text-[var(--accent)]">{range.range}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep(0)} className="mt-6 flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg> Назад
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Шаг 3 из 4</p>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Ваш бюджет</h2>
                    <p className="text-[var(--text-muted)] mb-8">Все цены включают предпродажную подготовку</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {budgetRanges.map((budget) => (
                        <button key={budget.value} onClick={() => handleBudgetSelect(budget.value)} className="group flex flex-col p-6 rounded-2xl border border-[var(--border)] text-left transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)] hover:-translate-y-1">
                          <span className="text-3xl mb-3">{budget.icon}</span>
                          <p className="font-heading font-bold text-lg mb-1">{budget.label}</p>
                          <p className="text-sm text-[var(--text-muted)]">{budget.desc}</p>
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep(1)} className="mt-6 flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg> Назад
                    </button>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">Шаг 4 из 4</p>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Ваш опыт катания</h2>
                    <p className="text-[var(--text-muted)] mb-8">Это поможет уточнить рекомендации</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {experienceLevels.map((level) => (
                        <button key={level.value} onClick={() => handleExperienceSelect(level.value)} className="group flex items-center gap-4 p-5 rounded-2xl border border-[var(--border)] text-left transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)] hover:-translate-y-1">
                          <span className="text-4xl">{level.icon}</span>
                          <div>
                            <p className="font-heading font-bold text-lg">{level.label}</p>
                            <p className="text-sm text-[var(--text-muted)]">{level.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep(2)} className="mt-6 flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg> Назад
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <div className="text-center mb-8">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }} className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--accent)] flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                </motion.div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-2">Подбор завершён</p>
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Ваш идеальный велосипед найден!</h2>
              </div>

              {recommendedSize && (
                <div className="bg-[var(--bg-secondary)] rounded-2xl p-5 mb-6 text-center">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-2">Рекомендованный размер рамы</p>
                  <p className="font-heading text-2xl md:text-3xl font-bold text-[var(--accent)]">{recommendedSize}</p>
                </div>
              )}

              <div className="flex flex-col gap-4 mb-8">
                {recommendedBikes.map((bike, i) => (
                  <motion.div key={bike.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
                    <Link to={bike.slug} className="group block p-6 rounded-2xl border border-[var(--border)] hover:border-[var(--accent)] transition-all hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-1">{bike.brand}</p>
                          <p className="font-heading font-bold text-2xl mb-2 group-hover:text-[var(--accent)] transition-colors">{bike.name}</p>
                          <p className="text-sm text-[var(--text-muted)] mb-3">{bike.reason}</p>
                          <p className="font-heading font-bold text-xl text-[var(--text)]">{bike.price.toLocaleString('ru-RU')} ₽</p>
                        </div>
                        <div className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/catalog" className="flex-1 py-4 rounded-xl bg-[var(--text)] text-[var(--bg)] font-heading font-semibold text-sm text-center hover:opacity-90 transition-opacity">Смотреть весь каталог</Link>
                <Link to="/contacts" className="flex-1 py-4 rounded-xl border border-[var(--border)] font-heading font-semibold text-sm text-center hover:border-[var(--accent)] transition-colors">Консультация эксперта</Link>
                <button onClick={reset} className="flex-1 py-4 rounded-xl bg-[var(--bg-secondary)] font-heading font-semibold text-sm hover:bg-[var(--border)] transition-colors">Пройти заново</button>
              </div>

              <p className="text-center text-xs text-[var(--text-muted)] mt-6">
                Нужна помощь в выборе? Напишите нам в{' '}
                <a href="https://t.me/CarbonaraBike" className="underline hover:text-[var(--accent)]">Telegram</a>{' '}
                или позвоните по телефону
              </p>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
