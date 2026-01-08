import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { SearchState } from './types';
import { ResultType } from '../shared/types';
import type { RootState } from '../store'

export interface SearchReducerState {
  searchQuery: string;
  page: number;
  year: string | undefined;
  resultType: ResultType | undefined;
  searchStateCache: Record<string, SearchState>;
}

const initialState: SearchReducerState = {
  searchQuery: '',
  page: 1,
  year: '',
  resultType: 'movie',
  searchStateCache: {},
}

// This is our main reducer for handling any state changes
export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setYear: (state, action: PayloadAction<string>) => {
      state.year = action.payload;
      state.page = 1;
    },
    setResultType: (state, action: PayloadAction<ResultType | undefined>) => {
      state.resultType = action.payload;
    },
    cacheSearchState: (state, action: PayloadAction<Record<string, SearchState>>) => {
      state.searchStateCache = {
        ...state.searchStateCache,
        ...action.payload
      };
    },
  },
})

// Extract the actions from our type-safe reducer
export const {
  setSearchQuery,
  setPage,
  setYear,
  setResultType,
  cacheSearchState
} = searchSlice.actions

// Define selectors for easy state access in components and hooks
export const getSearchQuery = (state: RootState) => state.search.searchQuery;
export const getSearchPage = (state: RootState) => state.search.page;
export const getSearchYear = (state: RootState) => state.search.year;
export const getSearchResultType = (state: RootState) => state.search.resultType;

export const getSearchStateFromCache = (state: RootState, cacheKey: string) => {
  return state.search.searchStateCache[cacheKey];
};

export default searchSlice.reducer
