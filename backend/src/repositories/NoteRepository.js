/**
 * @typedef {Object} Note
 * @property {number} id - Note ID
 * @property {string} title - Note title
 * @property {string} content - Note content
 * @property {number} createdBy - User ID who created the note
 * @property {string} createdAt - Creation timestamp
 * @property {string} updatedAt - Last update timestamp
 */

class NoteRepository {
  constructor() {
    // In-memory storage (in production, this would be a database connection)
    this.notes = [
      { 
        id: 1, 
        title: 'Welcome Note', 
        content: 'Welcome to the collaborative notes app! This is your first note.', 
        createdBy: 1, 
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      { 
        id: 2, 
        title: 'Getting Started', 
        content: 'You can create, edit, and collaborate on notes in real-time!', 
        createdBy: 2, 
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }

  /**
   * Get all notes
   * @returns {Note[]} Array of all notes
   */
  async findAll() {
    return [...this.notes];
  }

  /**
   * Find note by ID
   * @param {number} id - Note ID
   * @returns {Note|null} Note object or null if not found
   */
  async findById(id) {
    return this.notes.find(note => note.id === id) || null;
  }

  /**
   * Find notes by creator
   * @param {number} createdBy - User ID
   * @returns {Note[]} Array of notes created by user
   */
  async findByCreator(createdBy) {
    return this.notes.filter(note => note.createdBy === createdBy);
  }

  /**
   * Create a new note
   * @param {Object} noteData - Note data
   * @returns {Note} Created note
   */
  async create(noteData) {
    const newNote = {
      id: Date.now(), // Simple ID generation
      ...noteData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.notes.push(newNote);
    return newNote;
  }

  /**
   * Update note
   * @param {number} id - Note ID
   * @param {Object} updates - Update data
   * @returns {Note|null} Updated note or null if not found
   */
  async update(id, updates) {
    const noteIndex = this.notes.findIndex(note => note.id === id);
    if (noteIndex === -1) return null;

    this.notes[noteIndex] = {
      ...this.notes[noteIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return this.notes[noteIndex];
  }

  /**
   * Delete note
   * @param {number} id - Note ID
   * @returns {boolean} True if deleted, false if not found
   */
  async delete(id) {
    const noteIndex = this.notes.findIndex(note => note.id === id);
    if (noteIndex === -1) return false;

    this.notes.splice(noteIndex, 1);
    return true;
  }

  /**
   * Search notes by title or content
   * @param {string} query - Search query
   * @returns {Note[]} Array of matching notes
   */
  async search(query) {
    const searchTerm = query.toLowerCase();
    return this.notes.filter(note => 
      note.title.toLowerCase().includes(searchTerm) || 
      note.content.toLowerCase().includes(searchTerm)
    );
  }
}

module.exports = NoteRepository;
