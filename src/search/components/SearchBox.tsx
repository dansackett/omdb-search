import React from 'react';
import { connect, ConnectedProps } from 'react-redux';

import { ResultType } from '../../shared/types';
import { RootState, AppDispatch } from '../../store';
import { RESULT_TYPE_OPTIONS } from '../const';

import {
  getSearchYear,
  getSearchResultType,
  getSearchQuery,
  setYear,
  setPage,
  setResultType,
  setSearchQuery,
} from '../reducer';

/**
 * Redux State
 */

const mapStateToProps = (state: RootState) => {
  return {
    query: getSearchQuery(state),
    year: getSearchYear(state),
    resultType: getSearchResultType(state),
  };
};

const mapDispatchToProps = (dispatch: AppDispatch) => {
  return {
    onQueryChange: (query: string) => {
      dispatch(setPage(1));
      dispatch(setSearchQuery(query));
    },
    onYearChange: (year: string) => {
      dispatch(setYear(year));
    },
    onResultTypeChange: (resultType: ResultType | undefined) => {
      dispatch(setResultType(resultType));
    },
  };
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type PropsFromRedux =  ConnectedProps<typeof connector>;

/**
 * React Component
 */

interface SearchBoxProps extends PropsFromRedux {
  loading: boolean;
  onSearch: () => void;
}

function SearchBox({
  query,
  year,
  resultType,
  loading,
  onSearch,
  onQueryChange,
  onYearChange,
  onResultTypeChange
}: SearchBoxProps) {

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onQueryChange(e.target.value);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onYearChange(e.target.value);
  };

  const handleResultTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const rType = e.target.value as ResultType;
    onResultTypeChange(rType === '' as ResultType ? undefined : rType);
  };

  const handleSearchSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="max-w-4xl p-6 mx-auto bg-white rounded-md shadow-md dark:bg-gray-800">
      <form>
        <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-3">
          <div>
            <label className="text-gray-700 dark:text-gray-200" htmlFor="search">
              Title
            </label>

            <input
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
              id="search"
              type="text"
              value={query}
              onChange={handleQueryChange}
            />
          </div>

          <div>
            <label className="text-gray-700 dark:text-gray-200" htmlFor="year">
              Year
            </label>

            <input
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
              id="year"
              type="text"
              value={year}
              onChange={handleYearChange}
            />
          </div>

          <div>
            <label className="text-gray-700 dark:text-gray-200" htmlFor="type">
              Type
            </label>

            <select
              className="block w-full px-4 py-3 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
              value={resultType}
              onChange={handleResultTypeChange}
            >
              {
                RESULT_TYPE_OPTIONS.map(({ label, value }) => (
                  <option key={value} value={value}>{ label }</option>
                ))
              }
            </select>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            className="px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600"
            disabled={loading}
            onClick={handleSearchSubmit}
          >
            Search
          </button>
        </div>
      </form>
    </section>
  );
}

export default connector(SearchBox);
