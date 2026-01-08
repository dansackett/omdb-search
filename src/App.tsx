import React, { useEffect } from 'react';
import { connect, ConnectedProps } from 'react-redux';

import useSearch, { createSearchCacheKey } from './search/hooks/useSearch';
import { useHasChanged } from './shared/hooks/usePrevious';
import { RootState, AppDispatch } from './store';

import SearchBox from './search/components/SearchBox';
import SearchResults from './search/components/SearchResults';

import {
  getSearchYear,
  getSearchPage,
  getSearchResultType,
  getSearchQuery,
  getSearchStateFromCache,
  setPage
} from './search/reducer';

/**
 * Redux State
 */

const mapStateToProps = (state: RootState) => {
  const query = getSearchQuery(state);
  const year = getSearchYear(state);
  const resultType = getSearchResultType(state);
  const page = getSearchPage(state);

  const cacheKey = createSearchCacheKey(query, page, resultType, year);
  const cachedSearchResults = getSearchStateFromCache(state, cacheKey);

  return { cachedSearchResults, page, query };
};

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    onPageChange: (page: number) => {
      dispatch(setPage(page));
    }
  };
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type PropsFromRedux =  ConnectedProps<typeof connector>;

/**
 * Component
 */

function App({ cachedSearchResults, page, query, onPageChange }: PropsFromRedux) {
  const { results, totalResults, loading, error, search } = useSearch();
  const hasPageChanged = useHasChanged(page);

  const handlePaginationChange = (page: number) => {
    onPageChange(page);
  };

  useEffect(() => {
    if (hasPageChanged && query.length > 1) {
      search();
    }
  });

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="container px-6 py-16 mx-auto">
        <h1 className="text-2xl font-semibold text-center text-gray-800 capitalize lg:text-3xl dark:text-white">
          OMDB Search
        </h1>

        <p className="mt-4 text-center text-gray-500 dark:text-gray-300">
          Looking for a movie, series, or episode? We got you! Use the searchbox below to find exactly what you're looking for.
        </p>
      </div>

      <SearchBox loading={loading} onSearch={search} />

      <SearchResults
        currentPage={page}
        loading={loading}
        error={cachedSearchResults?.error || error}
        results={cachedSearchResults?.results || results}
        totalResults={cachedSearchResults?.totalResults || totalResults}
        onPageClick={handlePaginationChange}
      />
    </div>
  );
}

export default connector(App);
