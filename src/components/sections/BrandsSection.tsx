import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const brands = [
  {
    slug: 'seka',
    name: 'SEKA',
    tagline: 'Карбон Toray T1100 / T800',
    description: 'Карбоновые рамы Toray T1100/T800 для шоссе и гравела. Флагман — EXAERO GR. Производство по заказу.',
    models: ['SPEAR', 'ROC', 'SEKA Classic', 'EXAERO GR'],
  },
  {
    slug: 'java',
    name: 'Java',
    tagline: 'Итальянский дизайн, карбоновые технологии',
    description: 'Шоссейные, гравийные, TT и двухподвесные велосипеды для гонок и приключений.',
    models: ['Siluro 3', 'Fit 7', 'Saltafossi', 'Lava', 'FUOCO', 'Vega TT'],
  },
  {
    slug: 'twitter',
    name: 'Twitter',
    tagline: 'Полный спектр — от MTB до E-Bike',
    description: 'Горные, шоссейные, гравийные и электрические велосипеды с карбоновой рамой.',
    models: ['Storm', 'R10 Carbon', 'E-MTB', 'Gravel Pro'],
  },
  {
    slug: 'cycplus',
    name: 'Cycplus',
    tagline: 'GPS-компьютеры, насосы, аксессуары',
    description: 'Компактные электронасосы, GPS-велокомпьютеры и аксессуары для велосипедистов. 2-летняя гарантия.',
    models: ['AS2 Pro Max', 'AS2 Ultra', 'M2 GPS', 'M1 Computer'],
  },
];

export default function BrandsSection() {
  return (
    <section id="brands" className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-3">
            Бренды
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
            Официальный
            <br />
            <span className="text-[var(--accent)]">представитель</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                to={`/catalog?brand=${brand.slug}`}
                className="card-hover group flex flex-col h-full p-8 bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl hover:border-[var(--accent)] card-shadow"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-heading text-3xl font-bold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                      {brand.name}
                    </p>
                    <p className="text-xs font-medium text-[var(--text-muted)] mt-1">{brand.tagline}</p>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                  {brand.description}
                </p>

                <div className="mt-6 pt-6 border-t border-[var(--border)]">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">Модели</p>
                  <div className="flex flex-wrap gap-2">
                    {brand.models.map((model) => (
                      <span
                        key={model}
                        className="px-3 py-1 text-xs rounded-lg border border-[var(--border)] text-[var(--text-muted)] group-hover:border-[var(--accent)]/40 transition-colors"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                  Смотреть каталог <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
