import { render, screen } from '@testing-library/react';
import App from './App';

test('renders analytics dashboard title', () => {
  render(<App />);
  const titleElement = screen.getByText(/student analytics dashboard/i);
  expect(titleElement).toBeInTheDocument();
});
