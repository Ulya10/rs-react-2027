import type { CartItem as CartItemType } from '../types/types';

type CartItemProps = {
  item: CartItemType;
  onRemove: () => void;
  onUpdateQuantity: (qty: number) => void;
};

export function CartItem({ item, onRemove, onUpdateQuantity }: CartItemProps) {
  const { product, qty } = item;

  return (
    <li className="cart-item">
      <img src={product.image} alt={product.title} className="cart-item__image" />
      <div className="cart-item__info">
        <h3 className="cart-item__title">{product.title}</h3>
        <p className="cart-item__price">{`$${product.price.toFixed(2)}`}</p>
      </div>
      <div className="cart-item__controls">
        <button
          className="cart-item__qty-btn"
          onClick={() => onUpdateQuantity(qty - 1)}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="cart-item__qty">{qty}</span>
        <button
          className="cart-item__qty-btn"
          onClick={() => onUpdateQuantity(qty + 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
        <button className="cart-item__remove" onClick={onRemove} aria-label="Remove item">
          Remove
        </button>
      </div>
    </li>
  );
}
