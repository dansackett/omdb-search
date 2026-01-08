import React, { useEffect } from 'react';
import { useParams } from "react-router";

import useDisplay from '../hooks/useDisplay';

import SearchResult from '../../search/components/SearchResult';

function MovieDisplay() {
  const { imdbId } = useParams();
  const { result, loading, error, get } = useDisplay(imdbId || '');

  useEffect(() => {
    get();
  }, [get]);

  if (loading) {
    return <span>'Loading...'</span>;
  }

  if (error) {
    return <span>{ error }</span>;
  }

  if (!result) {
    return null;
  }

  return (
    <SearchResult result={result} />
  );
}

export default MovieDisplay;
