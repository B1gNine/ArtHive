 const express = require('express');
const app = express();
const port = 9000;
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser')
const connectDB = require('./db');
const userRouter = require('./routes/user.route.js');
const authRouter = require('./routes/auth.route.js');
const sellerRouter = require('./routes/seller.route.js'); 
const adminRouter = require('./routes/admin.route.js');
const uploadRouter = require('./routes/upload.route.js')
const artworkRouter = require('./routes/artwork.route.js')
const messageRouter = require('./routes/message.route.js')
const { errorMiddleware } = require('./utils/error.js')
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true
  }
});

io.on('connection', (socket) => {
  // console.log('User connected:', socket.id);

  socket.on('join', (userId) => {
    socket.join(userId);
    // console.log(`User ${userId} joined their room`);
  });

  socket.on('sendMessage', ({ senderId, receiverId, text }) => {
    // console.log('Message received:', { senderId, receiverId, text });

    io.to(receiverId).emit('receiveMessage', { senderId, receiverId, text });
  });
  socket.on('disconnect', () => {
    // console.log('User disconnected:', socket.id);
  });
});

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser())

app.use('/api', require('./api/send-email/route.js'));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

dotenv.config();

app.get('/', (req, res) => {
  res.send('Wagwan');
});
app.get('/seller', (req, res) => {
  res.send('/dashboard');
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

app.use('/api', userRouter);
app.use('/api/auth', authRouter);
app.use('/api/seller', sellerRouter); 
app.use('/api/admin', adminRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/artworks', artworkRouter)
app.use('/api/messages', messageRouter)
app.use(errorMiddleware)



connectDB();