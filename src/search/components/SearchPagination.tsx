import React from 'react';
import classnames from 'classnames';

interface SearchPaginationProps {
  currentPage: number;
  totalResults: number;
  pages: number;
  onPageClick: (page: number) => void
}

function SearchPagination({ currentPage, totalResults, pages, onPageClick }: SearchPaginationProps) {
  const isPreviousDisabled = currentPage === 1;
  const isNextDisabled = currentPage === pages;

  return (
    <div className="pt-8 flex items-center justify-center">
      <button
        disabled={isPreviousDisabled}
        onClick={() => onPageClick(currentPage - 1)}
        className={classnames(
          'px-4 py-2 mx-1 text-gray-700 transition-colors duration-300 transform bg-white rounded-md dark:bg-gray-800 dark:text-gray-200 hover:bg-blue-500 dark:hover:bg-blue-500 hover:text-white dark:hover:text-gray-200',
          {
            'px-4 py-2 mx-1 text-gray-500 capitalize bg-white rounded-md cursor-not-allowed dark:bg-gray-800 dark:text-gray-600': isPreviousDisabled
          }
        )}
      >
        Previous
      </button>

      <span className=" px-4 py-2 mx-1 text-slate-500">
        Page { currentPage } of { pages }
      </span>

      <button
        disabled={isNextDisabled}
        onClick={() => onPageClick(currentPage + 1)}
        className={classnames(
          'px-4 py-2 mx-1 text-gray-700 transition-colors duration-300 transform bg-white rounded-md dark:bg-gray-800 dark:text-gray-200 hover:bg-blue-500 dark:hover:bg-blue-500 hover:text-white dark:hover:text-gray-200',
          {
            'px-4 py-2 mx-1 text-gray-500 capitalize bg-white rounded-md cursor-not-allowed dark:bg-gray-800 dark:text-gray-600': isNextDisabled
          }
        )}
      >
        Next
      </button>
    </div>
  );
}

export default SearchPagination;
