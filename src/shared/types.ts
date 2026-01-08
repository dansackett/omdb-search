import { AxiosInstance } from 'axios';
import { SearchResults } from '../search/types';
import { DisplayResult } from '../display/types';

export type ResultType = 'movie' | 'series' | 'episode';
export type ResponseType = 'True' | 'False';

export interface Result {
  Title: string;
  Year: string;
  imdbID: string;
  Type: ResultType;
  Poster: string;
  Plot?: string;
}

export interface OmdbApi {
  _axiosInstance: AxiosInstance | undefined;
  search: (searchTerm: string, page?: number, resultType?: ResultType, year?: string) => Promise<SearchResults>;
  get: (imdbId: string) => Promise<DisplayResult>;
}

export type ApiSingleton = OmdbApi;
