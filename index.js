import express from 'express';
import dotenv from 'dotenv';
import { ThreadsAPI } from 'threads-api';

dotenv.config();
const app = express();
app.use(express.json());

const threadsAPI = new ThreadsAPI({
  username: process.env.USERNAME,
  password: process.env.PASSWORD,
});

app.post('/post', async (req, res) => {
  const { text } = req.body;
  try {
    const result = await threadsAPI.publish({ text });
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/', (req, res) => {
  res.send('Threads API is running!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
