class NoteService {
  constructor(noteRepository) {
    this.noteRepository = noteRepository;
  }

  async getAllNotes() {
    try {
      const notes = await this.noteRepository.getAllNotes();
      return {
        success: true,
        data: notes,
        message: 'Notes retrieved successfully'
      };
    } catch (error) {
      console.error('Service - Get all notes error:', error);
      return {
        success: false,
        message: 'Failed to retrieve notes'
      };
    }
  }

  async getNoteById(id) {
    try {
      const note = await this.noteRepository.getNoteById(id);
      
      if (!note) {
        return {
          success: false,
          message: 'Note not found'
        };
      }

      return {
        success: true,
        data: note,
        message: 'Note retrieved successfully'
      };
    } catch (error) {
      console.error('Service - Get note by ID error:', error);
      return {
        success: false,
        message: 'Failed to retrieve note'
      };
    }
  }

  async createNote(noteData, userId) {
    try {
      const newNote = {
        title: noteData.title,
        content: noteData.content,
        authorId: userId,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const createdNote = await this.noteRepository.createNote(newNote);
      
      return {
        success: true,
        data: createdNote,
        message: 'Note created successfully'
      };
    } catch (error) {
      console.error('Service - Create note error:', error);
      return {
        success: false,
        message: 'Failed to create note'
      };
    }
  }

  async updateNote(id, updates, userId) {
    try {
      const existingNote = await this.noteRepository.getNoteById(id);
      
      if (!existingNote) {
        return {
          success: false,
          message: 'Note not found'
        };
      }

      if (existingNote.authorId !== userId) {
        return {
          success: false,
          message: 'Permission denied'
        };
      }

      const updatedData = {
        ...updates,
        updatedAt: new Date()
      };

      const updatedNote = await this.noteRepository.updateNote(id, updatedData);
      
      return {
        success: true,
        data: updatedNote,
        message: 'Note updated successfully'
      };
    } catch (error) {
      console.error('Service - Update note error:', error);
      return {
        success: false,
        message: 'Failed to update note'
      };
    }
  }

  async deleteNote(id, userId) {
    try {
      const existingNote = await this.noteRepository.getNoteById(id);
      
      if (!existingNote) {
        return {
          success: false,
          message: 'Note not found'
        };
      }

      if (existingNote.authorId !== userId) {
        return {
          success: false,
          message: 'Permission denied'
        };
      }

      const success = await this.noteRepository.deleteNote(id);
      
      if (success) {
        return {
          success: true,
          message: 'Note deleted successfully'
        };
      } else {
        return {
          success: false,
          message: 'Failed to delete note'
        };
      }
    } catch (error) {
      console.error('Service - Delete note error:', error);
      return {
        success: false,
        message: 'Failed to delete note'
      };
    }
  }

  async searchNotes(query) {
    try {
      const notes = await this.noteRepository.searchNotes(query);
      
      return {
        success: true,
        data: notes,
        message: `Found ${notes.length} notes`
      };
    } catch (error) {
      console.error('Service - Search notes error:', error);
      return {
        success: false,
        message: 'Failed to search notes'
      };
    }
  }
}

module.exports = NoteService;
