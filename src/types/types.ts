export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
};

export type CartItem = {
  product: Product;
  qty: number;
};
