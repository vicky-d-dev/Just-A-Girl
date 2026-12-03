import { render, screen } from '@testing-library/react';
import App from '../App';

test('opens the cart page and offers a way back to the shop', () => {
  window.history.replaceState(null, '', '/cart');
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Your cart is empty.' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Start Shopping' })).toHaveAttribute('href', '/shop');
});
