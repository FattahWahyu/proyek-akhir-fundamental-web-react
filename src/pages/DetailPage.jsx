import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import useLanguage from '../hooks/useLanguage';
import { formatDate } from '../utils/date-formatter';
import {
    getNote,
    archiveNote,
    unarchiveNote,
    deleteNote,
} from '../utils/network-data';

function DetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { language, t } = useLanguage();

    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        loadNote();
    }, [id]);

    const loadNote = async () => {
        setLoading(true);
        const { error, data } = await getNote(id);
        if (!error) {
            setNote(data);
        } else {
            navigate('/');
        }
        setLoading(false);
    };

    const handleArchive = async () => {
        const { error } = note.archived
            ? await unarchiveNote(id)
            : await archiveNote(id);

        if (!error) {
            setToast({
                message: note.archived ? t('noteUnarchived') : t('noteArchived'),
                type: 'success',
            });
            setTimeout(() => navigate('/'), 1000);
        }
    };

    const handleDelete = async () => {
        const confirmed = window.confirm(
            t('confirmDelete') || 'Are you sure you want to delete this note?'
        );
        if (confirmed) {
            const { error } = await deleteNote(id);
            if (!error) {
                setToast({ message: t('noteDeleted'), type: 'success' });
                setTimeout(() => navigate('/'), 1000);
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <LoadingSpinner />
            </div>
        );
    }

    if (!note) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-4 py-8">
                <button
                    onClick={() => navigate(-1)}
                    className="mb-6 px-4 py-2 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-all"
                >
                    ← {t('back')}
                </button>

                <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        {note.title}
                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 mb-6">
                        {formatDate(note.createdAt, language)}
                    </p>

                    <div className="prose dark:prose-invert max-w-none mb-8">
                        <p className="text-gray-700 dark:text-gray-300 text-lg whitespace-pre-wrap">
                            {note.body}
                        </p>
                    </div>

                    <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <button
                            onClick={handleArchive}
                            className="flex-1 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-all"
                        >
                            {note.archived ? t('unarchive') : t('archive')}
                        </button>
                        <button
                            onClick={handleDelete}
                            className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all"
                        >
                            {t('delete')}
                        </button>
                    </div>
                </div>
            </div>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}

export default DetailPage;