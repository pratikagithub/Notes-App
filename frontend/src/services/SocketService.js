import io from 'socket.io-client';

class SocketService {
  constructor(apiBase) {
    this.apiBase = apiBase;
    this.socket = null;
    this.eventHandlers = new Map();
  }

  connect(token) {
    return new Promise((resolve, reject) => {
      try {
        this.socket = io(this.apiBase);
        
        this.socket.on('connect', () => {
          this.authenticate(token);
          resolve();
        });

        this.socket.on('connect_error', (error) => {
          reject(error);
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  authenticate(token) {
    if (this.socket) {
      this.socket.emit('authenticate', { token });
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.eventHandlers.clear();
    }
  }

  joinRoom(noteId) {
    if (this.socket) {
      this.socket.emit('join-room', noteId);
    }
  }

  leaveRoom(noteId) {
    if (this.socket) {
      this.socket.emit('leave-room', noteId);
    }
  }

  emitNoteUpdate(noteData) {
    if (this.socket) {
      this.socket.emit('note-update', noteData);
    }
  }

  emitCursorPosition(data) {
    if (this.socket) {
      this.socket.emit('cursor-position', data);
    }
  }

  emitTypingStart(data) {
    if (this.socket) {
      this.socket.emit('typing-start', data);
    }
  }

  emitTypingStop(data) {
    if (this.socket) {
      this.socket.emit('typing-stop', data);
    }
  }

  onNoteUpdated(callback) {
    this.addEventListener('note-updated', callback);
  }

  onCursorMoved(callback) {
    this.addEventListener('cursor-moved', callback);
  }

  onUserTyping(callback) {
    this.addEventListener('user-typing', callback);
  }

  addEventListener(event, callback) {
    if (this.socket) {
      this.socket.on(event, callback);
      
      if (!this.eventHandlers.has(event)) {
        this.eventHandlers.set(event, []);
      }
      this.eventHandlers.get(event).push(callback);
    }
  }

  on(event, callback) {
    this.addEventListener(event, callback);
  }

  removeEventListener(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
      
      if (this.eventHandlers.has(event)) {
        const handlers = this.eventHandlers.get(event);
        const index = handlers.indexOf(callback);
        if (index > -1) {
          handlers.splice(index, 1);
        }
      }
    }
  }

  isConnected() {
    return this.socket && this.socket.connected;
  }
}

export default SocketService;
