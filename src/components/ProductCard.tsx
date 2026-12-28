import type { Product } from '../types/types';
import { useCartStore } from '../store/useCartStore';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h2 className="product-card__title">{product.title}</h2>
      <p className="product-card__category">{product.category}</p>
      <p className="product-card__price">{`$${product.price.toFixed(2)}`}</p>
      <button className="product-card__button" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
