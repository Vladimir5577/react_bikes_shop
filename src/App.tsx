import { Routes, Route } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import CatalogPage from '@/pages/CatalogPage';
import ProductPage from '@/pages/ProductPage';
import CartPage from '@/pages/CartPage';
import AboutPage from '@/pages/AboutPage';
import ContactsPage from '@/pages/ContactsPage';
import NewsPage from '@/pages/NewsPage';
import QuizPage from '@/pages/QuizPage';
import ComparePage from '@/pages/ComparePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/catalog/:brand/:slug" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contacts" element={<ContactsPage />} />
      <Route path="/news" element={<NewsPage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/compare" element={<ComparePage />} />
    </Routes>
  );
}

export default App;
