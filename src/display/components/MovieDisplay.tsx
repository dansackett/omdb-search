import React, { useEffect, useState } from 'react';
import { useParams, Link } from "react-router";

import useDisplay from '../hooks/useDisplay';

const fallbackImageUrl = 'https://placehold.co/300x423';


function MovieDisplay() {
  const { imdbId } = useParams();
  const { result, loading, error, get } = useDisplay(imdbId || '');

  const [posterError, setPosterError] = useState<boolean>(false);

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
    <div className="container max-w-96 py-10 mx-auto">
      <img
        className="object-contain w-full rounded-lg h-96 "
        src={posterError ? fallbackImageUrl : result.Poster}
        alt={result.Title}
        onError={() => setPosterError(true)}
      />

      <div className="mt-8">
        <span className="text-blue-500 text-sm uppercase">{ result.Type }</span>

        <h1 className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
          { result.Title }
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          { result.Plot }
        </p>

        <div className="flex items-center justify-between mt-4">
            <div>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300 hover:underline hover:text-gray-500">
                { result.Year }
              </p>
            </div>

            <Link className="inline-block text-blue-500 underline hover:text-blue-400" to="/">
              Back
            </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieDisplay;
