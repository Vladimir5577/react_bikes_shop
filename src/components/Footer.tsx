import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border)] mt-auto pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-heading font-semibold text-lg mb-2">CARBONARA BIKE</p>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Официальный представитель брендов SEKA, Java, Twitter и Cycplus в России.
            </p>
            <p className="text-sm text-[var(--text-muted)] mt-2">
              Санкт-Петербург, 8-я линия В.О., 25
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">Навигация</p>
            <ul className="space-y-2">
              {[
                ['/catalog', 'Каталог'],
                ['/quiz', 'Подбор велосипеда'],
                ['/compare', 'Сравнение'],
                ['/news', 'Новости'],
                ['/about', 'О компании'],
                ['/contacts', 'Контакты'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">Контакты</p>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li><a href="tel:+79939680829" className="hover:text-[var(--text)] transition-colors">+7 993 968-08-29</a></li>
              <li><a href="mailto:sale@carbonarabike.ru" className="hover:text-[var(--text)] transition-colors">sale@carbonarabike.ru</a></li>
              <li><a href="https://t.me/CarbonaraBike" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)] transition-colors">Telegram</a></li>
            </ul>
            <div className="flex gap-3 mt-4">
              {[
                { href: 'https://t.me/CarbonaraBike', label: 'TG' },
                { href: 'https://youtube.com/@Carbonara_bike', label: 'YT' },
                { href: 'https://vk.com/carbonara_bike', label: 'VK' },
              ].map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--border)] text-xs font-medium text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Carbonara Bike. ИП Барановский А.В.
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            ИНН 470305253883
          </p>
        </div>
      </div>
    </footer>
  );
}
