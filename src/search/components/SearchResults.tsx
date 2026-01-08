import React from 'react';

import { Result } from '../../shared/types';
import { RESULTS_PER_PAGE } from '../const';

import SearchResult from './SearchResult';
import SearchPagination from './SearchPagination';

interface SearchResultsProps {
  loading: boolean;
  error: string | undefined;
  results: Result[];
  currentPage: number;
  totalResults: number;
  onPageClick: (page: number) => void
}

function SearchResults({
  loading,
  error,
  results,
  totalResults,
  currentPage,
  onPageClick
}: SearchResultsProps) {
  if (loading) {
    return (
      <div className="mt-2 text-center text-md tracking-wider text-slate-400">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-2 text-center text-md tracking-wider text-red-400">
        { error }
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="mt-2 text-center text-md tracking-wider text-slate-400">
        Nothing to see yet.
      </div>
    );
  }

  const pages = Math.ceil(totalResults / RESULTS_PER_PAGE)

  return (
    <section>
      <div className="container px-6 pt-2 pb-16 mx-auto">
        <SearchPagination
          totalResults={totalResults}
          currentPage={currentPage}
          pages={pages}
          onPageClick={onPageClick}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-5">
          {
            results.map((result: Result) => (
              <SearchResult key={result.imdbID} result={result} />
            ))
          }
        </div>
      </div>
    </section>
  );
}

export default SearchResults;
