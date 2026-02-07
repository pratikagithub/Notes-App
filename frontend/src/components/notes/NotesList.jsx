import React from 'react';
import { FileText, Search as SearchIcon } from 'lucide-react';
import NoteDisplay from './NoteDisplay';
import NoteEditor from './NoteEditor';

const NotesList = ({ 
  notes, 
  editingNote, 
  onEdit, 
  onSave, 
  onCancelEdit, 
  searchTerm, 
  onSearchChange 
}) => {
  console.log('NotesList render - notes:', notes, 'type:', typeof notes, 'isArray:', Array.isArray(notes));
  
  // Ensure notes is always an array
  const notesArray = Array.isArray(notes) ? notes : [];
  
  const filteredNotes = notesArray.filter(note =>
    note?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note?.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note?.createdByName?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  console.log('Filtered notes:', filteredNotes);

  return (
    <div>
      {/* Search Bar */}
      <div className="relative mb-6">
        <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search notes by title, content, or author..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm"
        />
      </div>

      {/* Notes Count */}
      {filteredNotes.length > 0 && (
        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
          <FileText size={16} />
          <span>
            {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
            {searchTerm && ` found for "${searchTerm}"`}
          </span>
        </div>
      )}

      {/* Notes List */}
      <div className="space-y-6">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-16">
            <FileText size={64} className="mx-auto text-gray-300 mb-4" />
            <div className="text-gray-500 text-xl mb-2">
              {searchTerm ? 'No notes found' : 'No notes yet'}
            </div>
            <div className="text-gray-400 text-sm">
              {searchTerm 
                ? 'Try adjusting your search terms or create a new note' 
                : 'Create your first note to get started with collaboration'
              }
            </div>
          </div>
        ) : (
          filteredNotes.map(note => (
            <div key={note.id}>
              {editingNote?.id === note.id ? (
                <NoteEditor
                  note={editingNote}
                  onSave={onSave}
                  onCancel={onCancelEdit}
                />
              ) : (
                <NoteDisplay
                  note={note}
                  onEdit={onEdit}
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotesList;
