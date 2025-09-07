// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// نخلي مجلد "public" هو اللي فيه موقعك
app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('💡 مستخدم دخل: ' + socket.id);

  // استقبال رسالة من المستخدم
  socket.on('sendMessage', (msg) => {
    // بث الرسالة لكل المستخدمين
    io.emit('newMessage', msg);
  });

  socket.on('disconnect', () => {
    console.log('❌ مستخدم خرج: ' + socket.id);
  });
});

// تشغيل الخادم
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🚀 شغال على http://localhost:${PORT}`));
