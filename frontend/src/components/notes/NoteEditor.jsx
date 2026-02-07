import React, { useState, useCallback } from 'react';
import { Save, X, Calendar, User } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const NoteEditor = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [isSaving, setIsSaving] = useState(false);
  const { socket } = useAppContext();

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) return;
    
    setIsSaving(true);
    try {
      await onSave(note.id, { title: title.trim(), content: content.trim() });
    } finally {
      setIsSaving(false);
    }
  };

  const handleContentChange = useCallback((value) => {
    setContent(value);
    // Real-time collaboration
    if (socket) {
      socket.emit('updateNote', {
        noteId: note.id,
        content: value,
        title: title
      });
    }
  }, [socket, note.id, title]);

  const handleTitleChange = useCallback((value) => {
    setTitle(value);
    // Real-time collaboration for title
    if (socket) {
      socket.emit('updateNote', {
        noteId: note.id,
        content: content,
        title: value
      });
    }
  }, [socket, note.id, content]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200 transition-all duration-200">
      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="text-2xl font-bold flex-1 mr-4 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          placeholder="Enter note title..."
        />
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            disabled={isSaving || !title.trim() || !content.trim()}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isSaving ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <Save size={16} />
            )}
            {isSaving ? 'Saving...' : 'Save'}
          </button>
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 flex items-center gap-2 transition-all duration-200"
          >
            <X size={16} />
            Cancel
          </button>
        </div>
      </div>
      
      <div className="mb-4">
        <textarea
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          className="w-full h-80 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all duration-200"
          placeholder="Start writing your note..."
        />
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-500 bg-gray-50 px-4 py-3 rounded-lg">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>Created by {note.createdByName}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>Last updated: {new Date(note.updatedAt).toLocaleString()}</span>
          </div>
        </div>
        <div className="text-xs">
          {content.length} characters
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
