import { fireEvent, render, screen } from '@testing-library/react';
import ResponsivePreview from './ResponsivePreview';

test('offers a fixed 1366 by 768 laptop preview', () => {
  render(<ResponsivePreview />);
  fireEvent.click(screen.getByRole('button', { name: /Laptop/i }));

  const frame = screen.getByTitle('Solyminx catalog laptop preview');
  expect(frame).toHaveStyle({ width: '1366px', height: '768px' });
  expect(screen.getByText('1366 × 768 laptop')).toBeInTheDocument();
});
