import { Result, ResponseType } from '../shared/types';

export interface DisplayResult extends Result {
  Response: ResponseType;
  Error?: string;
}

export interface DisplayState {
  loading: boolean;
  error: string | undefined;
  result: Result | undefined;
}
