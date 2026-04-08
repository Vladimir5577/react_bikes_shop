import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutSection from '@/components/sections/AboutSection';
import BenefitsSection from '@/components/sections/BenefitsSection';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="py-8 md:py-12 border-b border-[var(--border)] mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-2">О компании</p>
            <h1 className="font-heading text-3xl md:text-5xl font-bold">Carbonara Bike</h1>
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="text-base text-[var(--text-muted)] leading-relaxed mb-6">
              Официальный представитель брендов SEKA, Java, Twitter и Cycplus в России.
              Мы специализируемся на карбоновых велосипедах премиум-класса и сопутствующих аксессуарах.
            </p>
            <p className="text-base text-[var(--text-muted)] leading-relaxed mb-6">
              Наш шоурум находится в Санкт-Петербурге по адресу: 8-я линия В.О., 25.
              Приезжайте — протестируем велосипед, ответим на вопросы, поможем с выбором.
            </p>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              Работаем с 2020 года. За это время мы отправили более 1000 велосипедов по всей России —
              от Калининграда до Владивостока.
            </p>
          </div>
        </div>
        <AboutSection />
        <BenefitsSection />
      </main>
      <Footer />
    </>
  );
}
