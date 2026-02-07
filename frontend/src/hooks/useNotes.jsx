import { useState, useCallback } from 'react';
import { useAppContext } from '../contexts/AppContext';

// Single Responsibility Principle: Only handles note-related operations
// Interface Segregation Principle: Provides only note-specific functionality
const useNotes = () => {
  const [loading, setLoading] = useState(false);
  const { notes, setNotes, token, notesService } = useAppContext();

  // Open/Closed Principle: Can extend with new note operations without modifying existing ones
  const fetchNotes = useCallback(async () => {
    if (!token || !notesService) return;
    
    setLoading(true);
    try {
      const data = await notesService.getAllNotes();
      setNotes(data);
    } catch (error) {
      console.error('Error fetching notes:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [token, notesService, setNotes]);

  const saveNote = useCallback(async (noteId, updates) => {
    if (!token || !notesService) return;

    try {
      await notesService.updateNote(token, noteId, updates);
      
      // Optimistic update - Single Responsibility for UI state management
      setNotes(prev => prev.map(note => 
        note.id === noteId 
          ? { ...note, ...updates, updatedAt: new Date().toISOString() }
          : note
      ));
    } catch (error) {
      console.error('Error saving note:', error);
      // Revert optimistic update on error
      await fetchNotes();
      throw error;
    }
  }, [token, notesService, setNotes, fetchNotes]);

  const createNote = useCallback(async (noteData) => {
    if (!token || !notesService) return;

    try {
      const newNote = await notesService.createNote(token, noteData);
      // Note will be added via socket event, but we can also add optimistically
      setNotes(prev => [newNote, ...prev]);
      return newNote;
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  }, [token, notesService, setNotes]);

  const deleteNote = useCallback(async (noteId) => {
    if (!token || !notesService) return;

    try {
      await notesService.deleteNote(token, noteId);
      setNotes(prev => prev.filter(note => note.id !== noteId));
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  }, [token, notesService, setNotes]);

  // Interface Segregation: Return only what's needed
  return {
    notes,
    loading,
    fetchNotes,
    saveNote,
    createNote,
    deleteNote
  };
};

export default useNotes;
