import React, { useState, useEffect } from 'react';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import useLanguage from '../hooks/useLanguage';
import {
    getArchivedNotes,
    unarchiveNote,
    deleteNote,
} from '../utils/network-data';

function ArchivePage() {
    const { t } = useLanguage();
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState('');
    const [toast, setToast] = useState(null);

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        setLoading(true);
        const { error, data } = await getArchivedNotes();
        if (!error) {
            setNotes(data);
        }
        setLoading(false);
    };

    const handleUnarchive = async (id) => {
        const { error } = await unarchiveNote(id);
        if (!error) {
            setToast({ message: t('noteUnarchived'), type: 'success' });
            loadNotes();
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            t('confirmDelete') || 'Are you sure you want to delete this note?'
        );
        if (confirmed) {
            const { error } = await deleteNote(id);
            if (!error) {
                setToast({ message: t('noteDeleted'), type: 'success' });
                loadNotes();
            }
        }
    };

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-4 py-8">
                <SearchBar keyword={keyword} onKeywordChange={setKeyword} />

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    {t('archivedNotes')} ({filteredNotes.length})
                </h2>

                {loading ? (
                    <LoadingSpinner />
                ) : filteredNotes.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📦</div>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            {keyword
                                ? t('noNotesFound') || 'No notes found'
                                : t('noArchivedNotes') || 'No archived notes'}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredNotes.map((note) => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                onUnarchive={handleUnarchive}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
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

export default ArchivePage;