import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactFormSection from '@/components/sections/ContactFormSection';
import TelegramButton from '@/components/TelegramButton';

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="py-8 md:py-12 border-b border-[var(--border)] mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-2">Контакты</p>
            <h1 className="font-heading text-3xl md:text-5xl font-bold">Свяжитесь с нами</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="font-heading text-2xl font-bold mb-6">Контактная информация</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Адрес</p>
                  <p className="text-base">Санкт-Петербург, 8-я линия В.О., 25</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Телефон</p>
                  <p><a href="tel:+79939680829" className="text-[var(--accent)] hover:underline">+7 993 968-08-29</a></p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Email</p>
                  <p><a href="mailto:sale@carbonarabike.ru" className="text-[var(--accent)] hover:underline">sale@carbonarabike.ru</a></p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Telegram</p>
                  <TelegramButton label="Написать нам" size="sm" />
                </div>
              </div>
            </div>
            <div className="relative aspect-square lg:aspect-auto lg:h-80 rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border)]">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-9xl font-heading font-bold text-[var(--accent)] opacity-10">CB</span>
              </div>
            </div>
          </div>

          <ContactFormSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
