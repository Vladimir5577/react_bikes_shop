import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/lib/cartStore';

export default function CartIcon() {
  const totalCount = useCartStore((s) => s.totalCount());

  return (
    <Link to="/cart" className="relative p-2 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
      <ShoppingCart size={20} />
      {totalCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 flex items-center justify-center rounded-full bg-[var(--accent)] text-[var(--bg)] text-[10px] font-bold">
          {totalCount > 9 ? '9+' : totalCount}
        </span>
      )}
    </Link>
  );
}
