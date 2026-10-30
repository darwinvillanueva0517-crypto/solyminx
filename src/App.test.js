import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./halloween', () => ({
  ...jest.requireActual('./halloween'),
  isHalloweenThemeActive: () => true,
}));

test('renders Solyminx Flower Shop brand', () => {
  render(<App />);
  const brandElements = screen.getAllByText(/Solyminx/i);
  expect(brandElements.length).toBeGreaterThan(0);
});

test('keeps a single Halloween spider in the upper hero corner', () => {
  const { container } = render(<App />);
  expect(container.querySelectorAll('.hero-corner-spider')).toHaveLength(1);
  expect(container.querySelectorAll('.bouquet-web-spider')).toHaveLength(0);
});

