import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCartStore } from '@/lib/cartStore';
import { api } from '@/lib/api';
import { Trash2 } from 'lucide-react';

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽';
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCartStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', comment: '' });
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !consent) return;
    setSubmitting(true);
    setError(null);
    try {
      const orderData = {
        customer: {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        comment: form.comment.trim() || undefined,
        items: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          productName: item.productName,
          variantLabel: item.variantLabel,
        })),
      };
      await api.createOrder(orderData);
      clearCart();
      setSubmitted(true);
    } catch (err) {
      setError('Ошибка при отправке заказа. Попробуйте снова или свяжитесь с нами.');
      console.error('Order error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-16 pb-28 md:pb-24 flex items-center justify-center">
          <div className="text-center px-6">
            <p className="text-5xl mb-6">✓</p>
            <h1 className="font-heading text-3xl font-bold mb-4">Заявка отправлена!</h1>
            <p className="text-[var(--text-muted)] mb-8">Менеджер свяжется с вами в ближайшее время.</p>
            <Link to="/catalog" className="inline-block px-6 py-3 bg-[var(--text)] text-[var(--bg)] rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity">
              Вернуться в каталог
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 pb-28 md:pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="py-12 border-b border-[var(--border)] mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)] mb-2">Корзина</p>
            <h1 className="font-heading text-4xl font-bold">
              {items.length === 0 ? 'Корзина пуста' : `${items.length} ${items.length === 1 ? 'товар' : items.length < 5 ? 'товара' : 'товаров'}`}
            </h1>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[var(--text-muted)] mb-6">Добавьте велосипеды из каталога</p>
              <Link to="/catalog" className="inline-block px-6 py-3 bg-[var(--text)] text-[var(--bg)] rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity">
                Перейти в каталог
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-10">
              <div className="flex-1 flex flex-col gap-4">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 p-4 border border-[var(--border)] rounded-2xl">
                    <div className="w-20 h-20 rounded-xl bg-[var(--bg-secondary)] shrink-0 overflow-hidden">
                      {item.image && <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-semibold text-sm mb-0.5 truncate">{item.productName}</p>
                      <p className="text-xs text-[var(--text-muted)] mb-3">{item.variantLabel}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 border border-[var(--border)] rounded-lg overflow-hidden">
                          <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">−</button>
                          <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">+</button>
                        </div>
                        <span className="font-heading font-semibold text-sm">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.productId, item.variantId)} className="shrink-0 p-2 text-[var(--text-muted)] hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="lg:w-80 shrink-0">
                <div className="sticky top-24 border border-[var(--border)] rounded-2xl p-6">
                  <p className="font-heading font-semibold text-lg mb-1">Оформить заявку</p>
                  <p className="text-xs text-[var(--text-muted)] mb-6">Менеджер свяжется и уточнит детали</p>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border)]">
                    <span className="text-sm text-[var(--text-muted)]">Итого</span>
                    <span className="font-heading font-bold text-xl">{formatPrice(totalPrice())}</span>
                  </div>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input type="text" placeholder="Ваше имя" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
                    <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
                    <input type="tel" placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
                    <textarea placeholder="Комментарий" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} rows={2} className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none" />
                    <label className="flex items-start gap-2.5 cursor-pointer mt-1">
                      <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required className="mt-0.5 w-4 h-4 shrink-0 accent-[var(--accent)] cursor-pointer" />
                      <span className="text-xs text-[var(--text-muted)] leading-relaxed">Согласен на обработку персональных данных</span>
                    </label>
                    {error && (
                      <p className="text-xs text-red-500">{error}</p>
                    )}
                    <button type="submit" disabled={submitting || !form.name || !form.phone || !consent} className="mt-2 w-full py-3.5 rounded-xl btn-accent font-heading font-semibold text-sm disabled:opacity-40">
                      {submitting ? 'Отправка...' : 'Отправить заявку'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
