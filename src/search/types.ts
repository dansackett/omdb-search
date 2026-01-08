import { Result, ResponseType } from '../shared/types';

export interface SearchResults {
  Search?: Result[];
  totalResults: string;
  Response: ResponseType;
  Error?: string;
}

export interface SearchState {
  loading: boolean;
  error: string | undefined;
  results: Result[];
  totalResults: number;
}
