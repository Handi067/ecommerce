const { Server } = require('socket.io');
const { chats, notifications } = require('../../data/store');

const attachRealtimeServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: true, credentials: true },
  });

  io.on('connection', (socket) => {
    socket.on('join', (room) => socket.join(room));

    socket.on('chat:send', (message) => {
      const chat = {
        ...message,
        id: `${Date.now()}-${socket.id}`,
        createdAt: new Date().toISOString(),
      };
      chats.push(chat);
      io.to(message.roomId || 'marketplace').emit('chat:new', chat);
    });

    socket.on('notification:send', (payload) => {
      const notification = {
        ...payload,
        id: `${Date.now()}-${socket.id}`,
        createdAt: new Date().toISOString(),
      };
      notifications.push(notification);
      io.emit('notification:new', notification);
    });

    socket.on('order:update', (payload) => {
      io.emit('order:updated', { ...payload, createdAt: new Date().toISOString() });
    });
  });

  return io;
};

module.exports = { attachRealtimeServer };
