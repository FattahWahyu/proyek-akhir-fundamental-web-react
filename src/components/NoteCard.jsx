import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/date-formatter';
import useLanguage from '../hooks/useLanguage';

function NoteCard({ note, onArchive, onUnarchive, onDelete }) {
    const { language, t } = useLanguage();
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/note/${note.id}`);
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700">
            <div onClick={handleCardClick} className="cursor-pointer">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {note.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    {formatDate(note.createdAt, language)}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {note.body}
                </p>
            </div>

            <div className="flex gap-2 mt-4">
                {note.archived ? (
                    <button
                        onClick={() => onUnarchive(note.id)}
                        className="flex-1 px-3 py-2 text-sm bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition-all font-medium"
                    >
                        {t('unarchive')}
                    </button>
                ) : (
                    <button
                        onClick={() => onArchive(note.id)}
                        className="flex-1 px-3 py-2 text-sm bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-300 rounded hover:bg-yellow-200 dark:hover:bg-yellow-800 transition-all font-medium"
                    >
                        {t('archive')}
                    </button>
                )}
                <button
                    onClick={() => onDelete(note.id)}
                    className="flex-1 px-3 py-2 text-sm bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 rounded hover:bg-red-200 dark:hover:bg-red-800 transition-all font-medium"
                >
                    {t('delete')}
                </button>
            </div>
        </div>
    );
}

NoteCard.propTypes = {
    note: PropTypes.shape({
        id: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        body: PropTypes.string.isRequired,
        createdAt: PropTypes.string.isRequired,
        archived: PropTypes.bool.isRequired,
    }).isRequired,
    onArchive: PropTypes.func,
    onUnarchive: PropTypes.func,
    onDelete: PropTypes.func.isRequired,
};

export default NoteCard;