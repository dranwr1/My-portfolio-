const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// In-memory message store (or can be connected to MongoDB / Supabase / SQLite)
const messages = [];

// Contact API Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields (name, email, message) are required.'
    });
  }

  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email address.'
    });
  }

  const newMessage = {
    id: messages.length + 1,
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString()
  };

  messages.push(newMessage);
  console.log('📬 New contact message received:', newMessage);

  // Note: Here you can integrate Nodemailer or Supabase to send notifications to your own inbox.

  return res.status(200).json({
    success: true,
    message: 'Message received successfully!',
    data: { id: newMessage.id, receivedAt: newMessage.receivedAt }
  });
});

// Admin endpoint to view received messages (for development or authorized use)
app.get('/api/messages', (req, res) => {
  res.json({ success: true, count: messages.length, messages });
});

// Fallback to index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
