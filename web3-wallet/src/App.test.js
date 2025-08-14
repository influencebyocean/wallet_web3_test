import { render, screen } from '@testing-library/react';
import App from './App';

test('renders wallet header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Web3 Wallet/i);
  expect(headerElement).toBeInTheDocument();
});
