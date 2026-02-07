// Single Responsibility Principle: Handle real-time note events only
// Open/Closed Principle: Can add new note events without modification
// Dependency Inversion Principle: Depends on service abstractions

class NotesSocketHandler {
  constructor(noteService) {
    this.noteService = noteService;
    this.activeUsers = new Map(); // Track active users
  }

  /**
   * Handle socket connection
   * @param {Object} socket - Socket.IO socket instance
   */
  handleConnection(socket) {
    console.log(`User connected: ${socket.user ? socket.user.name : 'Anonymous'} (${socket.id})`);

    // Add user to active users
    if (socket.user) {
      this.activeUsers.set(socket.id, {
        id: socket.user.id,
        name: socket.user.name,
        email: socket.user.email,
        socketId: socket.id
      });

      // Broadcast user joined
      socket.broadcast.emit('user-joined', {
        user: {
          id: socket.user.id,
          name: socket.user.name
        }
      });

      // Send active users list to new user
      socket.emit('active-users', Array.from(this.activeUsers.values()));
    }

    // Join notes room for real-time updates
    socket.join('notes-room');

    // Set up event handlers
    this.setupEventHandlers(socket);
  }

  /**
   * Set up socket event handlers
   * @param {Object} socket - Socket.IO socket instance
   */
  setupEventHandlers(socket) {
    // Handle note creation
    socket.on('create-note', async (data) => {
      await this.handleCreateNote(socket, data);
    });

    // Handle note update
    socket.on('update-note', async (data) => {
      await this.handleUpdateNote(socket, data);
    });

    // Handle note deletion
    socket.on('delete-note', async (data) => {
      await this.handleDeleteNote(socket, data);
    });

    // Handle real-time editing
    socket.on('note-editing', (data) => {
      this.handleNoteEditing(socket, data);
    });

    // Handle typing indicators
    socket.on('typing-start', (data) => {
      this.handleTypingStart(socket, data);
    });

    socket.on('typing-stop', (data) => {
      this.handleTypingStop(socket, data);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      this.handleDisconnection(socket);
    });
  }

  /**
   * Handle note creation via socket
   */
  async handleCreateNote(socket, data) {
    try {
      if (!socket.user) {
        socket.emit('error', { message: 'Authentication required' });
        return;
      }

      const { title, content } = data;
      const result = await this.noteService.createNote({ title, content }, socket.user.id);

      if (result.success) {
        // Broadcast new note to all users
        socket.to('notes-room').emit('note-created', {
          note: result.data,
          createdBy: {
            id: socket.user.id,
            name: socket.user.name
          }
        });

        // Confirm to creator
        socket.emit('note-created', {
          note: result.data,
          createdBy: {
            id: socket.user.id,
            name: socket.user.name
          }
        });
      } else {
        socket.emit('error', { message: result.message });
      }
    } catch (error) {
      console.error('Socket create note error:', error);
      socket.emit('error', { message: 'Failed to create note' });
    }
  }

  /**
   * Handle note update via socket
   */
  async handleUpdateNote(socket, data) {
    try {
      if (!socket.user) {
        socket.emit('error', { message: 'Authentication required' });
        return;
      }

      const { id, title, content } = data;
      const result = await this.noteService.updateNote(id, { title, content }, socket.user.id);

      if (result.success) {
        // Broadcast note update to all users
        socket.to('notes-room').emit('note-updated', {
          note: result.data,
          updatedBy: {
            id: socket.user.id,
            name: socket.user.name
          }
        });

        // Confirm to updater
        socket.emit('note-updated', {
          note: result.data,
          updatedBy: {
            id: socket.user.id,
            name: socket.user.name
          }
        });
      } else {
        socket.emit('error', { message: result.message });
      }
    } catch (error) {
      console.error('Socket update note error:', error);
      socket.emit('error', { message: 'Failed to update note' });
    }
  }

  /**
   * Handle note deletion via socket
   */
  async handleDeleteNote(socket, data) {
    try {
      if (!socket.user) {
        socket.emit('error', { message: 'Authentication required' });
        return;
      }

      const { id } = data;
      const result = await this.noteService.deleteNote(id, socket.user.id);

      if (result.success) {
        // Broadcast note deletion to all users
        socket.to('notes-room').emit('note-deleted', {
          noteId: id,
          deletedBy: {
            id: socket.user.id,
            name: socket.user.name
          }
        });

        // Confirm to deleter
        socket.emit('note-deleted', {
          noteId: id,
          deletedBy: {
            id: socket.user.id,
            name: socket.user.name
          }
        });
      } else {
        socket.emit('error', { message: result.message });
      }
    } catch (error) {
      console.error('Socket delete note error:', error);
      socket.emit('error', { message: 'Failed to delete note' });
    }
  }

  /**
   * Handle real-time note editing
   */
  handleNoteEditing(socket, data) {
    if (!socket.user) return;

    const { noteId, content, cursorPosition } = data;
    
    // Broadcast to other users editing the same note
    socket.to('notes-room').emit('note-editing', {
      noteId,
      content,
      cursorPosition,
      user: {
        id: socket.user.id,
        name: socket.user.name
      }
    });
  }

  /**
   * Handle typing start indicator
   */
  handleTypingStart(socket, data) {
    if (!socket.user) return;

    const { noteId } = data;
    
    socket.to('notes-room').emit('typing-start', {
      noteId,
      user: {
        id: socket.user.id,
        name: socket.user.name
      }
    });
  }

  /**
   * Handle typing stop indicator
   */
  handleTypingStop(socket, data) {
    if (!socket.user) return;

    const { noteId } = data;
    
    socket.to('notes-room').emit('typing-stop', {
      noteId,
      user: {
        id: socket.user.id,
        name: socket.user.name
      }
    });
  }

  /**
   * Handle socket disconnection
   */
  handleDisconnection(socket) {
    console.log(`User disconnected: ${socket.user ? socket.user.name : 'Anonymous'} (${socket.id})`);

    if (socket.user) {
      // Remove from active users
      this.activeUsers.delete(socket.id);

      // Broadcast user left
      socket.broadcast.emit('user-left', {
        user: {
          id: socket.user.id,
          name: socket.user.name
        }
      });
    }
  }

  /**
   * Get active users
   */
  getActiveUsers() {
    return Array.from(this.activeUsers.values());
  }
}

module.exports = NotesSocketHandler;
