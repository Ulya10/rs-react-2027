import { useCartStore } from '../store/useCartStore';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';

type CartFlyoutProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function CartFlyout({ isOpen, onClose }: CartFlyoutProps) {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQty = useCartStore((state) => state.updateQty);
  const clearCart = useCartStore((state) => state.clearCart);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="cart-flyout">
      <div className="cart-flyout__header">
        <h2>Cart</h2>
        <button className="cart-flyout__close" type="button" onClick={onClose}>
          Close
        </button>
      </div>
      {items.length === 0 ? (
        <p className="cart-flyout__empty">Your cart is empty</p>
      ) : (
        <>
          <ul className="cart-flyout__list">
            {items.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                onRemove={() => removeFromCart(item.product.id)}
                onUpdateQuantity={(qty) => updateQty(item.product.id, qty)}
              />
            ))}
          </ul>
          <CartSummary items={items} onClear={clearCart} />
        </>
      )}
    </div>
  );
}
