class NotesController {
  constructor(noteService) {
    this.noteService = noteService;
    this.getAllNotes = this.getAllNotes.bind(this);
    this.getNoteById = this.getNoteById.bind(this);
    this.createNote = this.createNote.bind(this);
    this.updateNote = this.updateNote.bind(this);
    this.deleteNote = this.deleteNote.bind(this);
    this.searchNotes = this.searchNotes.bind(this);
  }

  async getAllNotes(req, res) {
    try {
      const result = await this.noteService.getAllNotes();
      const statusCode = result.success ? 200 : 500;
      res.status(statusCode).json(result);
    } catch (error) {
      console.error('Get all notes error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async getNoteById(req, res) {
    try {
      const noteId = parseInt(req.params.id);

      if (isNaN(noteId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid note ID'
        });
      }

      const result = await this.noteService.getNoteById(noteId);
      const statusCode = result.success ? 200 : 404;
      res.status(statusCode).json(result);
    } catch (error) {
      console.error('Get note by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async createNote(req, res) {
    try {
      const { title, content } = req.body;
      const userId = req.user.id;

      if (!title || !content) {
        return res.status(400).json({
          success: false,
          message: 'Title and content are required'
        });
      }

      const result = await this.noteService.createNote({ title, content }, userId);
      const statusCode = result.success ? 201 : 400;
      res.status(statusCode).json(result);
    } catch (error) {
      console.error('Create note error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async updateNote(req, res) {
    try {
      const noteId = parseInt(req.params.id);
      const { title, content } = req.body;
      const userId = req.user.id;

      if (isNaN(noteId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid note ID'
        });
      }

      const updates = {};
      if (title !== undefined) updates.title = title;
      if (content !== undefined) updates.content = content;

      if (Object.keys(updates).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No updates provided'
        });
      }

      const result = await this.noteService.updateNote(noteId, updates, userId);
      let statusCode = 200;
      if (!result.success) {
        statusCode = result.message === 'Note not found' ? 404 : 400;
      }
      res.status(statusCode).json(result);
    } catch (error) {
      console.error('Update note error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async deleteNote(req, res) {
    try {
      const noteId = parseInt(req.params.id);
      const userId = req.user.id;

      if (isNaN(noteId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid note ID'
        });
      }

      const result = await this.noteService.deleteNote(noteId, userId);
      let statusCode = 200;
      if (!result.success) {
        if (result.message === 'Note not found') statusCode = 404;
        else if (result.message === 'Permission denied') statusCode = 403;
        else statusCode = 400;
      }
      res.status(statusCode).json(result);
    } catch (error) {
      console.error('Delete note error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async searchNotes(req, res) {
    try {
      const { q } = req.query;

      if (!q) {
        return res.status(400).json({
          success: false,
          message: 'Search query is required'
        });
      }

      const result = await this.noteService.searchNotes(q);
      const statusCode = result.success ? 200 : 400;
      res.status(statusCode).json(result);
    } catch (error) {
      console.error('Search notes error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}

module.exports = NotesController;
