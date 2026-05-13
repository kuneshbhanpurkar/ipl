require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const setupSocket = require('./socket');
const { generateAndStoreQuestions } = require('./ai-service');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Setup Socket.io
setupSocket(server);

const PORT = process.env.PORT || 3000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

app.post('/api/generate-questions', async (req, res) => {
  try {
    const { count, difficulty } = req.body;
    const questions = await generateAndStoreQuestions(count || 5, difficulty || 'medium');
    res.json({ success: true, count: questions.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
