import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Solyminx Flower Shop brand', () => {
  render(<App />);
  const brandElements = screen.getAllByText(/Solyminx/i);
  expect(brandElements.length).toBeGreaterThan(0);
});

