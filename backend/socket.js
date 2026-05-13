const { Server } = require('socket.io');

module.exports = function setupSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: "*", // In production, restrict this to frontend URL
      methods: ["GET", "POST"]
    }
  });

  // Basic in-memory room management for MVP
  const rooms = new Map();

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_room', ({ roomId, user }) => {
      socket.join(roomId);
      
      if (!rooms.has(roomId)) {
        rooms.set(roomId, {
          players: [],
          status: 'waiting',
          currentQuestionIndex: 0
        });
      }
      
      const room = rooms.get(roomId);
      // Avoid duplicate players
      if (!room.players.find(p => p.id === user.uid)) {
        room.players.push({
          id: user.uid || socket.id,
          name: user.displayName || 'Anonymous',
          avatar: user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${socket.id}`,
          score: 0
        });
      }

      io.to(roomId).emit('room_update', { players: room.players, status: room.status });
      console.log(`${user.displayName || socket.id} joined room ${roomId}`);
    });

    socket.on('start_game', ({ roomId }) => {
      const room = rooms.get(roomId);
      if (room) {
        room.status = 'active';
        io.to(roomId).emit('game_started');
        // Logic to fetch questions from Supabase and broadcast would go here
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      // Handle player removal from rooms
    });
  });
};
