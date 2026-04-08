import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import BrandsSection from '@/components/sections/BrandsSection';
import CategoriesSection from '@/components/sections/CategoriesSection';
import FeaturedProductSection from '@/components/sections/FeaturedProductSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import CommunitySection from '@/components/sections/CommunitySection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import ReviewsSection from '@/components/sections/ReviewsSection';
import ArticlesSection from '@/components/sections/ArticlesSection';
import FAQSection from '@/components/sections/FAQSection';
import ContactFormSection from '@/components/sections/ContactFormSection';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BrandsSection />
        <CategoriesSection />
        <FeaturedProductSection />
        <AboutSection />
        <ServicesSection />
        <CommunitySection />
        <BenefitsSection />
        <ReviewsSection />
        <ArticlesSection />
        <FAQSection />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}
