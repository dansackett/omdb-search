import { initOmdbClient, getOmdbClient } from './omdb-api';
import { SearchResults } from '../search/types';
import { DisplayResult } from '../display/types';

describe('omdb-api search()', () => {
  beforeEach(() => {
    initOmdbClient();
  });

  it('returns results on successful search', async () => {
    const mockResponse: SearchResults = {
      Response: 'True',
      Search: [
        {
          Title: 'Inception',
          imdbID: 'tt1375666',
          Year: '2000',
          Type: 'movie',
          Poster: 'https://poster.com'
        }
      ],
      totalResults: '1',
    };

    const client = getOmdbClient();

    client._axiosInstance = {
      get: jest.fn().mockResolvedValue({ data: mockResponse }),
    } as any;

    const result = await client.search('Inception');

    expect(result.Response).toBe('True');
    expect(result.Search?.[0].Title).toBe('Inception');

    expect(client._axiosInstance!.get).toHaveBeenCalledWith(
      '',
      expect.objectContaining({
        params: expect.objectContaining({
          s: 'Inception',
          page: 1,
          r: 'json',
        }),
      })
    );
  });

  it('returns error when OMDB responds with Response=False', async () => {
    const mockResponse: SearchResults = {
      Response: 'False',
      Error: 'Movie not found!',
      Search: undefined,
      totalResults: '0',
    };

    const client = getOmdbClient();

    client._axiosInstance = {
      get: jest.fn().mockResolvedValue({ data: mockResponse }),
    } as any;

    const result = await client.search('badsearch');

    expect(result.Search).toBeUndefined();
    expect(result.Error).toBe('Movie not found!');
  });

  it('handles network failure', async () => {
    const client = getOmdbClient();

    client._axiosInstance = {
      get: jest.fn().mockRejectedValue(new Error('Network down')),
    } as any;

    const result = await client.search('Inception');

    expect(result.Search).toBeUndefined();
    expect(result.Error).toBe('Network down');
  });

  it('returns error when axios instance is missing', async () => {
    const client = getOmdbClient();

    client._axiosInstance = undefined;

    const result = await client.search('Inception');

    expect(result.Search).toBeUndefined();
    expect(result.Error).toBe('API instance has not been instantiated');
  });
});


describe('omdb-api get()', () => {
  beforeEach(() => {
    initOmdbClient();
  });

  it('returns result on successful fetch', async () => {
    const mockResponse: DisplayResult = {
      Response: 'True',
      Title: 'Inception',
      imdbID: 'tt1375666',
      Year: '2000',
      Type: 'movie',
      Poster: 'https://poster.com'
    };

    const client = getOmdbClient();

    client._axiosInstance = {
      get: jest.fn().mockResolvedValue({ data: mockResponse }),
    } as any;

    const result = await client.get('tt1375666');

    expect(result.Response).toBe('True');
    expect(result.Title).toBe('Inception');

    expect(client._axiosInstance!.get).toHaveBeenCalledWith(
      '',
      expect.objectContaining({
        params: expect.objectContaining({
          i: 'tt1375666',
          r: 'json',
        }),
      })
    );
  });

  it('returns error when OMDB responds with Response=False', async () => {
    const mockResponse: DisplayResult = {
      Response: 'False',
      Error: 'Movie not found!',
      Title: 'Inception',
      imdbID: 'tt1375666',
      Year: '2000',
      Type: 'movie',
      Poster: 'https://poster.com'
    };

    const client = getOmdbClient();

    client._axiosInstance = {
      get: jest.fn().mockResolvedValue({ data: mockResponse }),
    } as any;

    const result = await client.search('badsearch');

    expect(result.Error).toBe('Movie not found!');
  });

  it('handles network failure', async () => {
    const client = getOmdbClient();

    client._axiosInstance = {
      get: jest.fn().mockRejectedValue(new Error('Network down')),
    } as any;

    const result = await client.get('tt1375666');

    expect(result.Error).toBe('Network down');
  });

  it('returns error when axios instance is missing', async () => {
    const client = getOmdbClient();

    client._axiosInstance = undefined;

    const result = await client.get('Inception');

    expect(result.Error).toBe('API instance has not been instantiated');
  });
});
