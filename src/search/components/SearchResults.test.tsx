import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './../../test-utils';
import { ResultType } from '../../shared/types';

import SearchResults from './SearchResults';

test('renders search results', () => {
  const props = {
    loading: false,
    error: undefined,
    results: [
      {
        Title: 'Elf',
        Year: '2000',
        imdbID: '123',
        Type: 'movie' as ResultType,
        Poster: 'https://poster.com'
      }
    ],
    currentPage: 1,
    totalResults: 1,
    onPageClick: (page: number) => {}
  };

  renderWithProviders(<SearchResults { ...props } />);

  expect(screen.getByText(/Elf/i)).toBeInTheDocument();
  expect(screen.getByText(/1 of 1/i)).toBeInTheDocument();
});


test('renders loading message', () => {
  const props = {
    loading: true,
    error: undefined,
    results: [],
    currentPage: 1,
    totalResults: 0,
    onPageClick: (page: number) => {}
  };

  renderWithProviders(<SearchResults { ...props } />);

  expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
});


test('renders error message', () => {
  const props = {
    loading: false,
    error: 'An error occured',
    results: [],
    currentPage: 1,
    totalResults: 0,
    onPageClick: (page: number) => {}
  };

  renderWithProviders(<SearchResults { ...props } />);

  expect(screen.getByText(/An error occured/i)).toBeInTheDocument();
});
