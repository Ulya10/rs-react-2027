import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CartButton } from '../components/CartButton';
import { CartFlyout } from '../components/CartFlyout';
import { CartSummary } from '../components/CartSummary';
import { ProductCard } from '../components/ProductCard';
import { useCartStore } from '../store/useCartStore';
import type { CartItem, Product } from '../types/types';

const product: Product = {
  id: 1,
  title: 'Alpha',
  price: 10,
  image: 'alpha.jpg',
  category: 'Cat',
};

const other: Product = {
  id: 2,
  title: 'Beta',
  price: 5.5,
  image: 'beta.jpg',
  category: 'Cat',
};

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe('ProductCard', () => {
  it('renders product data and adds the product to the cart', () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole('heading', { name: 'Alpha' })).toBeInTheDocument();
    expect(screen.getByText('$10.00')).toBeInTheDocument();
    expect(screen.getByText('Cat')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /add to cart/iu }));

    expect(useCartStore.getState().items).toEqual([{ product, qty: 1 }]);
  });
});

describe('CartButton', () => {
  it('calls onClick and shows the total quantity badge', () => {
    const onClick = vi.fn();
    render(<CartButton onClick={onClick} />);

    expect(screen.queryByText('1')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cart' }));
    expect(onClick).toHaveBeenCalledOnce();

    act(() => {
      useCartStore.getState().addToCart(product);
    });

    expect(screen.getByText('1')).toBeInTheDocument();
  });
});

describe('CartFlyout', () => {
  it('renders nothing when closed', () => {
    render(<CartFlyout isOpen={false} onClose={() => {}} />);

    expect(screen.queryByRole('heading', { name: 'Cart' })).not.toBeInTheDocument();
  });

  it('shows an empty state and calls onClose', () => {
    const onClose = vi.fn();
    render(<CartFlyout isOpen onClose={onClose} />);

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('renders items, updates quantities, removes items and clears the cart', () => {
    const savedItems: CartItem[] = [
      { product, qty: 2 },
      { product: other, qty: 1 },
    ];
    useCartStore.setState({ items: savedItems });

    render(<CartFlyout isOpen onClose={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Alpha' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Beta' })).toBeInTheDocument();
    expect(screen.getByText('$25.50')).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: 'Increase quantity' })[0]);
    expect(useCartStore.getState().items[0]?.qty).toBe(3);

    fireEvent.click(screen.getAllByRole('button', { name: 'Decrease quantity' })[0]);
    expect(useCartStore.getState().items[0]?.qty).toBe(2);

    fireEvent.click(screen.getAllByRole('button', { name: 'Remove item' })[1]);
    expect(useCartStore.getState().items).toEqual([{ product, qty: 2 }]);

    fireEvent.click(screen.getByRole('button', { name: 'Clear Cart' }));
    expect(useCartStore.getState().items).toEqual([]);
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });
});

describe('CartSummary', () => {
  it('renders nothing for an empty cart', () => {
    const { container } = render(<CartSummary items={[]} onClear={() => {}} />);

    expect(container).toBeEmptyDOMElement();
  });
});
