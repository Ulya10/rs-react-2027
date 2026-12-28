import { useCartStore } from '../store/useCartStore';
type CartButtonProps = {
  onClick: () => void;
};

export function CartButton({ onClick }: CartButtonProps) {
  const itemCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.qty, 0));

  return (
    <button className="cart-button" onClick={onClick}>
      Cart
      {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
    </button>
  );
}
