const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const Message = require('./models/Message');

// Connect to MongoDB
connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));

app.get('/', (req, res) => {
  res.send('Chat App Backend is running');
});

// Socket.IO Integration
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Listen for sending message
  socket.on('sendMessage', async (data) => {
    try {
      // Save message to database
      const newMessage = await Message.create({
        sender: data.sender, // Assuming data contains sender ObjectId
        content: data.content,
      });

      // Optionally populate the sender before broadcasting (if client needs it)
      await newMessage.populate('sender', 'username');

      // Emit to all connected clients
      io.emit('receiveMessage', newMessage);
    } catch (error) {
      console.error('Error saving message:', error);
    }
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
