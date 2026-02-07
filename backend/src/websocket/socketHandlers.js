const handleConnection = (socketManager) => {
  return (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-room', (noteId) => {
      socket.join(`note-${noteId}`);
      console.log(`User ${socket.id} joined room note-${noteId}`);
    });

    socket.on('leave-room', (noteId) => {
      socket.leave(`note-${noteId}`);
      console.log(`User ${socket.id} left room note-${noteId}`);
    });

    socket.on('note-update', (data) => {
      const { noteId, title, content, userId } = data;
      
      if (!noteId || !userId) {
        socket.emit('error', { message: 'Invalid data provided' });
        return;
      }

      socket.to(`note-${noteId}`).emit('note-updated', {
        noteId,
        title,
        content,
        userId,
        timestamp: new Date()
      });
    });

    socket.on('cursor-position', (data) => {
      const { noteId, position, userId } = data;
      
      if (!noteId || !userId) {
        return;
      }

      socket.to(`note-${noteId}`).emit('cursor-moved', {
        userId,
        position,
        timestamp: new Date()
      });
    });

    socket.on('typing-start', (data) => {
      const { noteId, userId } = data;
      
      if (!noteId || !userId) {
        return;
      }

      socket.to(`note-${noteId}`).emit('user-typing', {
        userId,
        isTyping: true,
        timestamp: new Date()
      });
    });

    socket.on('typing-stop', (data) => {
      const { noteId, userId } = data;
      
      if (!noteId || !userId) {
        return;
      }

      socket.to(`note-${noteId}`).emit('user-typing', {
        userId,
        isTyping: false,
        timestamp: new Date()
      });
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  };
};

module.exports = { handleConnection };
