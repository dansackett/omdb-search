import React, { useState } from 'react';
import { Link } from "react-router";

import { Result } from '../../shared/types';

const fallbackImageUrl = 'https://placehold.co/300x423';

interface SearchResultProps {
  result: Result;
}

function SearchResults({ result }: SearchResultProps) {
  const [posterError, setPosterError] = useState<boolean>(false);
  return (
    <div>
      <img
        className="object-contain w-full rounded-lg h-96 "
        src={posterError ? fallbackImageUrl : result.Poster}
        alt={result.Title}
        onError={() => setPosterError(true)}
      />

      <div className="mt-8 text-center">
        <h1 className="mt-4 text-xl font-semibold text-gray-800 dark:text-white">
          { result.Title }
        </h1>

        <Link className="inline-block text-blue-500 underline hover:text-blue-400" to={result.imdbID}>
          View
        </Link>
      </div>
    </div>
  );
}

export default SearchResults;
