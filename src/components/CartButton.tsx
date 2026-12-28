import { selectCartCount, useCartStore } from '../store/useCartStore';
type CartButtonProps = {
  onClick: () => void;
};

export function CartButton({ onClick }: CartButtonProps) {
  const itemCount = useCartStore(selectCartCount);

  return (
    <button className="cart-button" onClick={onClick}>
      Cart
      {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
    </button>
  );
}
