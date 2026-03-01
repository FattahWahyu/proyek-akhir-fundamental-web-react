import React, { useState, useEffect } from 'react';
import NoteCard from '../components/NoteCard';
import NoteInput from '../components/NoteInput';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import useLanguage from '../hooks/useLanguage';
import {
    getActiveNotes,
    addNote,
    archiveNote,
    deleteNote,
} from '../utils/network-data';

function HomePage() {
    const { t } = useLanguage();
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showInput, setShowInput] = useState(false);
    const [keyword, setKeyword] = useState('');
    const [toast, setToast] = useState(null);

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        setLoading(true);
        const { error, data } = await getActiveNotes();
        if (!error) {
            setNotes(data);
        }
        setLoading(false);
    };

    const handleAddNote = async ({ title, body }) => {
        const { error } = await addNote({ title, body });
        if (!error) {
            setToast({ message: t('noteCreated'), type: 'success' });
            setShowInput(false);
            loadNotes();
        }
    };

    const handleArchive = async (id) => {
        const { error } = await archiveNote(id);
        if (!error) {
            setToast({ message: t('noteArchived'), type: 'success' });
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
                <div className="mb-8">
                    {!showInput ? (
                        <button
                            onClick={() => setShowInput(true)}
                            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-semibold shadow-lg transition-all"
                        >
                            + {t('createNote')}
                        </button>
                    ) : (
                        <NoteInput
                            onAddNote={handleAddNote}
                            onCancel={() => setShowInput(false)}
                        />
                    )}
                </div>

                <SearchBar keyword={keyword} onKeywordChange={setKeyword} />

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    {t('activeNotes')} ({filteredNotes.length})
                </h2>

                {loading ? (
                    <LoadingSpinner />
                ) : filteredNotes.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📝</div>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            {keyword ? t('noNotesFound') || 'No notes found' : t('noNotes')}
                        </p>
                        {!keyword && (
                            <p className="text-gray-500 dark:text-gray-500 mt-2">
                                {t('createFirst')}
                            </p>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredNotes.map((note) => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                onArchive={handleArchive}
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

export default HomePage;