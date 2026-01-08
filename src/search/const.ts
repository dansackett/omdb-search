export const RESULT_TYPE_MOVIE = 'movie';
export const RESULT_TYPE_SERIES = 'series';
export const RESULT_TYPE_EPISODE = 'episode';

export const RESULT_TYPE_OPTIONS: Record<string, string>[] = [
  { label: 'All', value: '' },
  { label: 'Movie', value: 'movie' },
  { label: 'Series', value: 'series' },
  { label: 'Episode', value: 'epsiode' },
];

export const RESULTS_PER_PAGE = 10;
