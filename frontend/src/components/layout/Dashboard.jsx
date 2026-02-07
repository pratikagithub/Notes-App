import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useAppContext, API_BASE } from '../../contexts/AppContext';
import Header from './Header';
import Sidebar from './Sidebar';
import NotesList from '../notes/NotesList';
import CreateNoteForm from '../notes/CreateNoteForm';
import useNotes from '../../hooks/useNotes';

const Dashboard = () => {
  const { token, socket } = useAppContext();
  const [editingNote, setEditingNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  
  const {
    notes,
    loading,
    fetchNotes,
    saveNote
  } = useNotes();

  // Fetch notes on component mount
  useEffect(() => {
    if (token) {
      fetchNotes();
    }
  }, [token, fetchNotes]);

  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowCreateForm(false);
  };

  const handleSaveNote = async (noteId, updates) => {
    try {
      await saveNote(noteId, updates);
      setEditingNote(null);

      // Emit real-time update
      if (socket) {
        socket.emit('updateNote', {
          noteId,
          ...updates
        });
      }
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  const handleCreateSuccess = () => {
    fetchNotes(); // Refresh notes list
  };

  const handleNewNoteClick = () => {
    setShowCreateForm(true);
    setEditingNote(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
          <div className="text-lg text-gray-600">Loading your notes...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Action Bar */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Notes</h2>
                <p className="text-gray-600 mt-1">
                  Collaborate with your team in real-time
                </p>
              </div>
              
              <button
                onClick={handleNewNoteClick}
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center gap-3 shadow-lg transition-all duration-200 transform hover:scale-105"
              >
                <Plus size={20} />
                New Note
              </button>
            </div>

            {/* Create Note Form */}
            {showCreateForm && (
              <CreateNoteForm
                onClose={() => setShowCreateForm(false)}
                onSuccess={handleCreateSuccess}
              />
            )}

            {/* Notes List */}
            <NotesList
              notes={notes}
              editingNote={editingNote}
              onEdit={handleEditNote}
              onSave={handleSaveNote}
              onCancelEdit={handleCancelEdit}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
