import React from 'react';
import PropTypes from 'prop-types';
import useLanguage from '../hooks/useLanguage';

function SearchBar({ keyword, onKeywordChange }) {
    const { t } = useLanguage();

    return (
        <div className="mb-6">
            <input
                type="text"
                value={keyword}
                onChange={(e) => onKeywordChange(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder={t('search')}
            />
        </div>
    );
}

SearchBar.propTypes = {
    keyword: PropTypes.string.isRequired,
    onKeywordChange: PropTypes.func.isRequired,
};

export default SearchBar;