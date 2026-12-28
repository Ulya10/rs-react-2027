import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders products from the catalog', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /wireless headphones pro/iu })).toBeInTheDocument();
  });
});
