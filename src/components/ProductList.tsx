import { products } from '../data/products';
import { ProductCard } from './ProductCard';

export function ProductList() {
  return (
    <div className="product-list">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}
