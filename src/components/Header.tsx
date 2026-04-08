import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '@/lib/cartStore';
import CartIcon from '@/components/CartIcon';
import TelegramButton from '@/components/TelegramButton';

const navLinks = [
  { to: '/catalog', label: 'Каталог' },
  { to: '/quiz', label: 'Подбор' },
  { to: '/compare', label: 'Сравнение' },
  { to: '/news', label: 'Новости' },
  { to: '/about', label: 'О нас' },
  { to: '/contacts', label: 'Контакты' },
];

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved === 'dark' || (!saved && prefersDark);
    setDark(isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  if (!mounted) return <div className="w-12 h-6" />;

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      className="relative w-12 h-6 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] transition-colors duration-300 hover:border-[var(--accent)] focus:outline-none"
    >
      <span className="absolute inset-0.5 rounded-full transition-colors duration-300" style={{ background: dark ? 'var(--accent)' : 'transparent' }} />
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm"
        style={{ left: dark ? 'calc(100% - 1.375rem)' : '0.125rem', background: dark ? 'var(--bg)' : 'var(--text)' }}
      >
        {dark ? (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--accent)' }}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--bg)' }}><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        )}
      </span>
    </button>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <>
      {/* Desktop Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-8 h-16 transition-all duration-300 ${scrolled ? 'bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)] header-shadow' : 'bg-transparent'}`}>
        <Link to="/" className="font-heading font-bold text-lg tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors">CARBONARA BIKE</Link>
        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className={`relative text-sm font-medium transition-colors pb-0.5 ${isActive(link.to) ? 'text-[var(--text)] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-[var(--accent)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}>{link.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <CartIcon />
          <TelegramButton label="Telegram" size="sm" />
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-4 left-4 right-4 z-50 bg-[var(--bg)]/50 backdrop-blur-xl border border-[var(--border)]/40 flex items-center justify-between h-14 px-2 shadow-2xl rounded-2xl" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <MobileTab to="/" icon="home" label="Главная" active={isActive('/')} />
        <MobileTab to="/catalog" icon="grid" label="Каталог" active={isActive('/catalog')} />
        <MobileTab to="/quiz" icon="help" label="Подбор" active={isActive('/quiz')} />
        <MobileCartTab active={isActive('/cart')} />
        <ThemeToggleMobile />
      </nav>
    </>
  );
}

function MobileCartTab({ active }: { active?: boolean }) {
  const totalCount = useCartStore((s) => s.totalCount());
  return (
    <Link to="/cart" className={`relative flex flex-col items-center gap-0.5 px-2 py-1.5 transition-colors ${active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
      {active && <span className="absolute top-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-[var(--accent)]" />}
      <div className="relative">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
        {totalCount > 0 && (<span className="absolute -top-1 -right-1 w-3.5 h-3.5 flex items-center justify-center rounded-full bg-[var(--accent)] text-white text-[8px] font-bold">{totalCount > 9 ? '9+' : totalCount}</span>)}
      </div>
      <span className={`text-[9px] font-medium ${active ? 'font-semibold' : ''}`}>Корзина</span>
    </Link>
  );
}

function MobileTab({ to, icon, label, active }: { to: string; icon: string; label: string; active?: boolean }) {
  return (
    <Link to={to} className={`relative flex flex-col items-center gap-0.5 px-2 py-1.5 transition-colors ${active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
      {active && <span className="absolute top-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-[var(--accent)]" />}
      <MobileIcon name={icon} />
      <span className={`text-[9px] font-medium ${active ? 'font-semibold' : ''}`}>{label}</span>
    </Link>
  );
}

function MobileIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    home: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>),
    grid: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>),
    help: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>),
    newspaper: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" /><path d="M18 14h-8" /><path d="M15 18h-5" /><path d="M10 6h8v4h-8V6Z" /></svg>),
    'map-pin': (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>),
  };
  return <>{icons[name]}</>;
}

function ThemeToggleMobile() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved === 'dark' || (!saved && prefersDark);
    setDark(isDark);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  if (!mounted) return <div className="w-12 h-6" />;

  return (
    <button onClick={toggle} aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'} className="relative flex flex-col items-center gap-0.5 px-1.5 py-1.5 transition-colors text-[var(--text-muted)] hover:text-[var(--text)]">
      <div className="relative w-4 h-4">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 transition-all duration-500 ${dark ? 'rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 transition-all duration-500 ${dark ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-50'}`}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
      </div>
      <span className="text-[8px] font-medium leading-none">{dark ? 'Светлая' : 'Тёмная'}</span>
    </button>
  );
}
