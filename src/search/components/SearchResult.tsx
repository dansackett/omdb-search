import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { Result } from '../../shared/types';

const fallbackImageUrl = 'https://placehold.co/300x423';

interface SearchResultProps {
  result: Result;
}


function SearchResult({ result }: SearchResultProps) {
  const navigate = useNavigate();
  const [posterError, setPosterError] = useState<boolean>(false);

  return (
    <div
      className="w-full max-w-xs overflow-hidden bg-white rounded-lg shadow-lg dark:bg-gray-800 hover:bg-gray-700 cursor-pointer py-5 px-2"
      onClick={() => { navigate(result.imdbID); }}
    >
      <img
        className="object-contain w-full h-56"
        src={posterError ? fallbackImageUrl : result.Poster}
        alt={result.Title}
        onError={() => setPosterError(true)}
      />

      <div className="pt-5 text-center">
        <span className="block text-xl font-bold text-gray-800 dark:text-white">
          { result.Title }
        </span>
      </div>
    </div>
  );
}

export default SearchResult;
