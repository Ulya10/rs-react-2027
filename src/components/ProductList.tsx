import { products } from '../data/products';
import { ProductCard } from './ProductCard';

export function ProductList() {
  return (
    <div>
      {products.map((item) => (
        <ProductCard
          key={item.id}
          id={item.id}
          title={item.title}
          category={item.category}
          price={item.price}
          image={item.image}
        />
      ))}
    </div>
  );
}
