import { fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders products from the catalog', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /wireless headphones pro/iu })).toBeInTheDocument();
  });

  it('opens and closes the cart flyout from the header', () => {
    render(<App />);

    expect(screen.queryByText('Your cart is empty')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cart' }));
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByText('Your cart is empty')).not.toBeInTheDocument();
  });
});
