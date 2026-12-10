import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the Easy Grocery banner', () => {
  window.matchMedia = jest.fn((query) => ({
    matches: false,
    media: query,
    addListener: jest.fn(),
    removeListener: jest.fn(),
  }));
  const { getByText } = render(<App />);
  expect(getByText('Easy Grocery')).toBeInTheDocument();
});
