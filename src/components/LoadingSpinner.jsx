import React from 'react';
import useLanguage from '../hooks/useLanguage';

function LoadingSpinner() {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">{t('loading')}</p>
        </div>
    );
}

export default LoadingSpinner;