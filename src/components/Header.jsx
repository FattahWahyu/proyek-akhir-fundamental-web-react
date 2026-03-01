import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useTheme from '../hooks/useTheme';
import useLanguage from '../hooks/useLanguage';
import useAuth from '../hooks/useAuth';

function Header() {
    const { theme, toggleTheme } = useTheme();
    const { language, toggleLanguage, t } = useLanguage();
    const { user, onLogout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md transition-colors duration-300">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">N</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {t('appName')}
                        </h1>
                    </Link>

                    <div className="flex items-center space-x-4">
                        {user && (
                            <>
                                <Link
                                    to="/"
                                    className="hidden sm:block text-sm text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                                >
                                    {t('activeNotes')}
                                </Link>
                                <Link
                                    to="/archive"
                                    className="hidden sm:block text-sm text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                                >
                                    {t('archivedNotes')}
                                </Link>
                                <span className="hidden sm:block text-sm text-gray-600 dark:text-gray-300">
                                    {user.name}
                                </span>
                            </>
                        )}

                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                            title={t('toggleTheme')}
                        >
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>

                        <button
                            onClick={toggleLanguage}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                            title={t('toggleLanguage')}
                        >
                            🌐 <span className="ml-1 text-xs font-semibold">{language.toUpperCase()}</span>
                        </button>

                        {user && (
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all text-sm font-medium"
                            >
                                {t('logout')}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;