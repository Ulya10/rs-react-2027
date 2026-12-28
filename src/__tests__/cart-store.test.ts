import { beforeEach, describe, expect, it } from 'vitest';
import {
  getCartCount,
  getCartTotal,
  selectCartCount,
  selectCartTotal,
  useCartStore,
} from '../store/useCartStore';
import type { CartItem, Product } from '../types/types';

const product: Product = {
  id: 1,
  title: 'Alpha',
  price: 10,
  image: 'alpha.jpg',
  category: 'Test',
};

const other: Product = {
  id: 2,
  title: 'Beta',
  price: 5.5,
  image: 'beta.jpg',
  category: 'Test',
};

const items: CartItem[] = [
  { product, qty: 2 },
  { product: other, qty: 3 },
];

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe('useCartStore: adding items', () => {
  it('starts empty', () => {
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('adds a new item snapshot with qty 1', () => {
    useCartStore.getState().addToCart(product);

    expect(useCartStore.getState().items).toEqual([{ product, qty: 1 }]);
  });

  it('increments qty of an existing item without duplicating', () => {
    useCartStore.getState().addToCart(product);
    useCartStore.getState().addToCart(product);
    useCartStore.getState().addToCart(other);

    expect(useCartStore.getState().items).toEqual([
      { product, qty: 2 },
      { product: other, qty: 1 },
    ]);
  });
});

describe('useCartStore: updating and removing items', () => {
  it('removes only the matching product', () => {
    useCartStore.setState({ items });

    useCartStore.getState().removeFromCart(product.id);

    expect(useCartStore.getState().items).toEqual([{ product: other, qty: 3 }]);
  });

  it('sets qty for a positive value and keeps other items', () => {
    useCartStore.setState({ items });

    useCartStore.getState().updateQty(product.id, 4);

    expect(useCartStore.getState().items).toEqual([
      { product, qty: 4 },
      { product: other, qty: 3 },
    ]);
  });

  it('removes the item when qty is zero or less', () => {
    useCartStore.setState({ items });

    useCartStore.getState().updateQty(product.id, 0);
    expect(useCartStore.getState().items).toEqual([{ product: other, qty: 3 }]);

    useCartStore.getState().updateQty(other.id, -1);
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('clears all items', () => {
    useCartStore.setState({ items });

    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toEqual([]);
  });
});

describe('cart selectors', () => {
  it('counts item quantities', () => {
    expect(getCartCount(items)).toBe(5);
    expect(selectCartCount({ ...useCartStore.getState(), items })).toBe(5);
  });

  it('calculates total price', () => {
    expect(getCartTotal(items)).toBe(36.5);
    expect(selectCartTotal({ ...useCartStore.getState(), items })).toBe(36.5);
  });
});

describe('cart persistence', () => {
  it('persists only items to localStorage', () => {
    useCartStore.getState().addToCart(product);

    const stored = JSON.parse(localStorage.getItem('cart-storage') ?? '{}') as {
      state?: Record<string, unknown>;
    };

    expect(stored.state).toEqual({ items: [{ product, qty: 1 }] });
  });

  it('rehydrates items from localStorage', async () => {
    localStorage.setItem('cart-storage', JSON.stringify({ state: { items }, version: 0 }));

    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual(items);
  });
});
