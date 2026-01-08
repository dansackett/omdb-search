import { useState, useCallback } from 'react';
import { SearchResults, SearchState } from '../types';
import { ApiSingleton, ResultType } from '../../shared/types';
import { useAppSelector, useAppDispatch } from '../../store';

import {
  getSearchQuery,
  getSearchPage,
  getSearchYear,
  getSearchResultType,
  cacheSearchState,
  getSearchStateFromCache,
} from '../reducer';

import { getOmdbClient } from '../../lib/omdb-api';


/**
 * Create a cache key for search. The goal is to use the query params to define
 * the cache key so if any of those change we can appropriately cache the new
 * data.
 *
 * @param query: string
 * @param page: number
 * @param resultType?: ResultType
 * @param year?: string
 *
 * @return string
 */
export const createSearchCacheKey = (query: string, page: number, resultType?: ResultType, year?: string): string => {
  const queryParams: Record<string, string> = {
    s: query.trim().toLowerCase(),
    page: page.toString(),
    type: resultType || '',
    y: year || ''
  };

  const queryStr = new URLSearchParams(queryParams);

  return queryStr.toString();
};


/**
 * useSearch is a React hook which contains all of the state required for
 * searching the OMDB API. The goal is to encapsulate the loading, error, and
 * result state in one function while also hooking into our cache store to
 * return results that have been previously searched for.
 *
 * @return void
 */
const useSearch = () => {
  const [state, setState] = useState<SearchState>({
    loading: false,
    error: undefined,
    results: [],
    totalResults: 0
  });

  const dispatch = useAppDispatch();

  const query = useAppSelector(getSearchQuery);
  const page = useAppSelector(getSearchPage);
  const year = useAppSelector(getSearchYear);
  const resultType = useAppSelector(getSearchResultType);

  const searchCacheKey = createSearchCacheKey(query, page, resultType, year);
  const cachedEntry = useAppSelector((state) => getSearchStateFromCache(state, searchCacheKey));

  const search = useCallback(async () => {
    const cleanedQuery = query.trim();

    if (!cleanedQuery) {
      setState({
        loading: false,
        error: 'Please include a search query',
        results: [],
        totalResults: 0
      });

      return;
    }


    if (cachedEntry) {
      console.info('CACHE HIT!');

      setState(cachedEntry);

      return;
    }
    
    setState((prevState) => ({ ...prevState, loading: true, error: undefined }));

    try {
      const client: ApiSingleton = getOmdbClient();
      const response: SearchResults = await client.search(query, page, resultType, year);
      const successfulSearchState = {
        loading: false,
        results: response.Search || [],
        error: response.Error,
        totalResults: Number(response.totalResults)
      }

      setState(successfulSearchState);


      // Update the cache if we get results back
      if (response.Search) {
        dispatch(cacheSearchState({ [searchCacheKey]: successfulSearchState }));
      }

    } catch (error) {
      setState({
        loading: false,
        results: [],
        error: (error as Error).message,
        totalResults: 0
      });

    }

  }, [cachedEntry, searchCacheKey, query, page, resultType, year, dispatch]);

  return { ...state, search };
};


export default useSearch;
