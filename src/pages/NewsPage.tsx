import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArticlesSection from '@/components/sections/ArticlesSection';

const news = [
  { title: 'Поступление SEKA SPEAR', date: '2024-03-15', desc: 'Новая партия рам SEKA SPEAR в наличии. Все размеры и цвета.' },
  { title: 'Тест-драйв Java Siluro 3', date: '2024-03-10', desc: 'Приглашаем на тест-драйв флагманского шоссейника Java.' },
  { title: 'Cycplus AS2 Ultra — обзор', date: '2024-03-05', desc: 'Подробный обзор нового электронасоса с OLED-дисплеем.' },
  { title: 'Режим работы в праздники', date: '2024-02-28', desc: 'Информация о работе шоурума в праздничные дни.' },
];

export default function NewsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="py-8 md:py-12 border-b border-[var(--border)] mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-2">Новости</p>
            <h1 className="font-heading text-3xl md:text-5xl font-bold">Последние новости</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {news.map((item, i) => (
              <article key={i} className="p-6 bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl hover:border-[var(--accent)] transition-colors">
                <time className="text-xs text-[var(--text-muted)] mb-2 block">{new Date(item.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                <h3 className="font-heading text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
              </article>
            ))}
          </div>

          <ArticlesSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
