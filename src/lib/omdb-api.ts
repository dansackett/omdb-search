import axios from 'axios';

import { ApiSingleton, ResultType } from '../shared/types';
import { SearchResults } from '../search/types';
import { DisplayResult } from '../display/types';


const API_BASE_URL = `http://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_API_KEY}`;


/**
 * Initialize the axios instance once as a singleton so we can reuse the same
 * object for the lifetime of this session's requests. We are using in-memory
 * caching to help reduce requests to the API.
 *
 * @return void
 */
export const initOmdbClient = ()=> {
  const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 5000,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  _apiSingleton = {
    _axiosInstance: axiosInstance,
    search: search,
    get: get
  };
};


/**
 * This is the canonical way to get an axios client that is configured to make
 * requests against the OMDB API.
 *
 * @return ApiSingleton
 */
export const getOmdbClient = (): ApiSingleton => {
  if (!_apiSingleton) {
    throw new Error('You must initialize the OMDB API instance before calling it.');
  }

  return _apiSingleton;
};


/**
 * This function will create an AbortSignal which ensures a request that times
 * out is handled apporpriately and closed.
 *
 * @param timeoutMs: number
 *
 * @return AbortSignal
 */
const createAbortSignal = (timeoutMs: number): AbortSignal => {
  const abortController = new AbortController();
  setTimeout(() => abortController.abort(), timeoutMs || 0);

  return abortController.signal;
}


/**
 * Extract the error message from a caught error in our API calls. This is
 * meant to normalize the error formatting between APIs.
 *
 * @param error unknown
 *
 * @return string
 */
const getErrorMessage = (error: unknown): string => {
  let err = 'An unknown error occurred';

  if (axios.isAxiosError(error)) {
    if (error.response) {
      err = error.response.data;

    } else if (error.request) {
      err = `No response received: ${error.request}`;
    }
  } else if (error instanceof Error) {
    err = error.message;
  }

  return err;
};


/**
 * Search movies based on a filtering criteria.
 *
 * @param searchTerm string
 * @param page number
 * @param resultType? ResultType
 * @param year? string
 *
 * @return Promise<SearchResults>
 */
const search = async (searchTerm: string, page: number = 1, resultType?: ResultType, year?: string): Promise<SearchResults> => {
  const searchResults: SearchResults = {
    Search: [],
    totalResults: '0',
    Response: 'False',
    Error: undefined
  }

  try {
    const omdbClient = getOmdbClient();

    if (!omdbClient || !omdbClient._axiosInstance) {
      throw new Error('API instance has not been instantiated');
    }

    const response = await omdbClient._axiosInstance.get<SearchResults>('', {
      signal: createAbortSignal(5000),
      params: {
        s: searchTerm,
        type: resultType,
        y: year,
        r: 'json',
        page: page
      }
    });

    const data = response.data;

    if (data.Response === 'False') {
      throw new Error(data.Error || 'No results found');
    }

    return data;

  } catch (error: unknown) {
    searchResults.Search = undefined;
    searchResults.Error = getErrorMessage(error);;
  }

  return searchResults;
};


/**
 * Get a single movie based on IMDB ID
 *
 * @param imdbId string
 *
 * @return Promise<DisplayResult>
 */
const get = async (imdbId: string): Promise<DisplayResult> => {
  const displayResult: DisplayResult = {
    Response: 'False',
    Error: undefined,
    Title: '',
    Year: '',
    imdbID: '',
    Type: 'movie',
    Poster: ''
  }

  try {
    const omdbClient = getOmdbClient();

    if (!omdbClient || !omdbClient._axiosInstance) {
      throw new Error('API instance has not been instantiated');
    }

    const response = await omdbClient._axiosInstance.get<DisplayResult>('', {
      signal: createAbortSignal(5000),
      params: {
        i: imdbId,
        r: 'json',
      }
    });

    const data = response.data;

    if (data.Response === 'False') {
      throw new Error(data.Error || 'No results found');
    }

    return data;

  } catch (error: unknown) {
    displayResult.Error = getErrorMessage(error);;
  }

  return displayResult;
};


/**
 * _apiSingleton is a private instance which ensures we only have a single
 * instance of our API client at a time. This ensures we have a stable and
 * consistent way to access our API client with the configuration we expect.
 */
let _apiSingleton: ApiSingleton = {
  _axiosInstance: undefined,
  search: search,
  get: get
};
