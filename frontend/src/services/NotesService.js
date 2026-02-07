class NotesService {
  constructor(apiBase) {
    this.apiBase = apiBase;
  }

  getToken() {
    return localStorage.getItem('authToken');
  }

  async getAllNotes() {
    try {
      const token = this.getToken();
      const response = await fetch(`${this.apiBase}/api/notes`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result.success ? result.data : [];
    } catch (error) {
      console.error('Error fetching notes:', error);
      return [];
    }
  }

  async getNoteById(id) {
    try {
      const token = this.getToken();
      const response = await fetch(`${this.apiBase}/api/notes/${id}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error fetching note:', error);
      return null;
    }
  }

  async createNote(noteData) {
    try {
      const token = this.getToken();
      const response = await fetch(`${this.apiBase}/api/notes`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(noteData),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error creating note:', error);
      return { success: false, message: 'Failed to create note' };
    }
  }

  async updateNote(id, updates) {
    try {
      const token = this.getToken();
      const response = await fetch(`${this.apiBase}/api/notes/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error updating note:', error);
      return { success: false, message: 'Failed to update note' };
    }
  }

  async deleteNote(id) {
    try {
      const token = this.getToken();
      const response = await fetch(`${this.apiBase}/api/notes/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error deleting note:', error);
      return { success: false, message: 'Failed to delete note' };
    }
  }

  async searchNotes(query) {
    try {
      const token = this.getToken();
      const response = await fetch(`${this.apiBase}/api/notes/search?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result.success ? result.data : [];
    } catch (error) {
      console.error('Error searching notes:', error);
      return [];
    }
  }
}

export default NotesService;
