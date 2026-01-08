import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { Result } from '../shared/types';
import type { RootState } from '../store'

export interface DisplayState {
  displayStateCache: Record<string, Result>;
}

const initialState: DisplayState = {
  displayStateCache: {},
}

// This is our main reducer for handling any state changes
export const displaySlice = createSlice({
  name: 'display',
  initialState,
  reducers: {
    cacheDisplayState: (state, action: PayloadAction<Record<string, Result>>) => {
      state.displayStateCache = {
        ...state.displayStateCache,
        ...action.payload
      };
    },
  },
})

// Extract the actions from our type-safe reducer
export const {
  cacheDisplayState
} = displaySlice.actions

// Define selectors for easy state access in components and hooks
export const getDisplayStateFromCache = (state: RootState, imdbId: string) => {
  if (imdbId === '') {
    return undefined;
  }

  return state.display.displayStateCache[imdbId];
};

export default displaySlice.reducer
