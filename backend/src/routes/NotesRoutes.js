// Single Responsibility Principle: Define notes routes only
// Open/Closed Principle: Can add new notes routes without modification
// Dependency Inversion Principle: Depends on controller abstractions

const express = require('express');
const ValidationMiddleware = require('../middleware/ValidationMiddleware');
const ErrorMiddleware = require('../middleware/ErrorMiddleware');

class NotesRoutes {
  constructor(notesController, authMiddleware) {
    this.notesController = notesController;
    this.authMiddleware = authMiddleware;
    this.router = express.Router();
    this.setupRoutes();
  }

  setupRoutes() {
    // GET /api/notes - Get all notes
    this.router.get(
      '/',
      ErrorMiddleware.asyncHandler(this.notesController.getAllNotes)
    );

    // GET /api/notes/search - Search notes
    this.router.get(
      '/search',
      ValidationMiddleware.validateSearch(),
      ErrorMiddleware.asyncHandler(this.notesController.searchNotes)
    );

    // GET /api/notes/:id - Get note by ID
    this.router.get(
      '/:id',
      ValidationMiddleware.validateNoteId(),
      ErrorMiddleware.asyncHandler(this.notesController.getNoteById)
    );

    // POST /api/notes - Create new note (requires authentication)
    this.router.post(
      '/',
      ErrorMiddleware.asyncHandler(this.authMiddleware.authenticate),
      ValidationMiddleware.validateCreateNote(),
      ErrorMiddleware.asyncHandler(this.notesController.createNote)
    );

    // PUT /api/notes/:id - Update note (requires authentication)
    this.router.put(
      '/:id',
      ErrorMiddleware.asyncHandler(this.authMiddleware.authenticate),
      ValidationMiddleware.validateUpdateNote(),
      ErrorMiddleware.asyncHandler(this.notesController.updateNote)
    );

    // DELETE /api/notes/:id - Delete note (requires authentication)
    this.router.delete(
      '/:id',
      ErrorMiddleware.asyncHandler(this.authMiddleware.authenticate),
      ValidationMiddleware.validateNoteId(),
      ErrorMiddleware.asyncHandler(this.notesController.deleteNote)
    );
  }

  getRouter() {
    return this.router;
  }
}

module.exports = NotesRoutes;
