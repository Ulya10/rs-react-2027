import { getCartCount, getCartTotal } from '../store/useCartStore';
import type { CartItem } from '../types/types';

type CartSummaryProps = {
  items: CartItem[];
  onClear: () => void;
};

export function CartSummary({ items, onClear }: CartSummaryProps) {
  const total = getCartTotal(items);
  const itemCount = getCartCount(items);

  if (items.length === 0) return null;

  return (
    <div className="cart-summary">
      <div className="cart-summary__row">
        <span>Items:</span>
        <span>{itemCount}</span>
      </div>
      <div className="cart-summary__row cart-summary__total">
        <span>Total:</span>
        <strong>{`$${total.toFixed(2)}`}</strong>
      </div>
      <button className="cart-summary__clear" onClick={onClear}>
        Clear Cart
      </button>
    </div>
  );
}
