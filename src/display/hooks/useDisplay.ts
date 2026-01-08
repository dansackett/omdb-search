import { useState, useCallback } from 'react';
import { ApiSingleton, Result } from '../../shared/types';
import { DisplayResult, DisplayState } from '../types';
import { useAppSelector, useAppDispatch } from '../../store';

import {
  cacheDisplayState,
  getDisplayStateFromCache
} from '../reducer';

import { getOmdbClient } from '../../lib/omdb-api';


/**
 * useDisplay is a hook that simplifies the fetch and cache logic around
 * showing a movide's display page. It contains loading and error states for us
 * so we can comfortably import this state into another component and use it to
 * isolate this specific interaction.
 */
const useDisplay = (imdbId: string) => {
  const [state, setState] = useState<DisplayState>({
    loading: false,
    error: undefined,
    result: undefined,
  });

  const dispatch = useAppDispatch();

  const cachedEntry: Result | undefined = useAppSelector(state => getDisplayStateFromCache(state, imdbId || ''));

  const get = useCallback(async () => {
    if (cachedEntry) {
      console.info('CACHE HIT!');

      setState({
        loading: false,
        result: cachedEntry,
        error: undefined
      });

      return;
    }
    
    setState((prevState) => ({ ...prevState, loading: true, error: undefined }));

    try {
      const client: ApiSingleton = getOmdbClient();
      const response: DisplayResult = await client.get(imdbId);

      setState({
        loading: false,
        result: response,
        error: response.Error
      });


      // Update the cache if we get results back
      if (response.Response === 'True') {
        dispatch(cacheDisplayState({ [imdbId]: response }));
      }

    } catch (error) {
      setState({
        loading: false,
        result: undefined,
        error: (error as Error).message
      });

    }

  }, [cachedEntry, imdbId, dispatch]);

  return { ...state, get };
};


export default useDisplay;
