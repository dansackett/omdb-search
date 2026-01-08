import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './test-utils';

import App from './App';

test('renders search landing page', () => {
  renderWithProviders(<App />);
  const linkElement = screen.getByText(/OMDB Search/i);
  expect(linkElement).toBeInTheDocument();
});
