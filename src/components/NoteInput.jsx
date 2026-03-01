import React, { useState } from 'react';
import PropTypes from 'prop-types';
import useLanguage from '../hooks/useLanguage';
import useInput from '../hooks/useInput';

function NoteInput({ onAddNote, onCancel }) {
    const { t } = useLanguage();
    const [title, onTitleChange] = useInput('');
    const [body, onBodyChange] = useInput('');
    const [titleCharsLeft, setTitleCharsLeft] = useState(50);

    const handleTitleChange = (e) => {
        if (e.target.value.length <= 50) {
            onTitleChange(e);
            setTitleCharsLeft(50 - e.target.value.length);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim() && body.trim()) {
            onAddNote({ title, body });
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
            <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {t('noteTitle')}
                    </label>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                        {titleCharsLeft} {t('charactersLeft') || 'characters left'}
                    </span>
                </div>
                <input
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder={t('noteTitle')}
                    maxLength={50}
                />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('noteBody')}
                </label>
                <textarea
                    value={body}
                    onChange={onBodyChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                    placeholder={t('noteBody')}
                    rows={6}
                />
            </div>

            <div className="flex gap-4">
                <button
                    onClick={handleSubmit}
                    disabled={!title.trim() || !body.trim()}
                    className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {t('save')}
                </button>
                <button
                    onClick={onCancel}
                    className="flex-1 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-all"
                >
                    {t('cancel')}
                </button>
            </div>
        </div>
    );
}

NoteInput.propTypes = {
    onAddNote: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
};

export default NoteInput;