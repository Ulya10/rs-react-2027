import type { Product } from '../types/types';

export function ProductCard({ title, price, image, category }: Product) {
  return (
    <div>
      <h2>{title}</h2>
      <img src={image} alt={title} />
      <p>{price}</p>
      <p>{category}</p>
    </div>
  );
}
