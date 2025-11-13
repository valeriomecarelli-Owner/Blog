require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const contentRoutes = require('./routes/contentRoutes');
const userRoutes = require('./routes/userRoutes');
const commentRoutes = require('./routes/commentRoutes');
const path = require('path');

const app = express();

connectDB();

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/contents', contentRoutes);
app.use('/api/comments', commentRoutes)
app.use('/uploads', express.static('uploads'));

app.use('/public', express.static('public'));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

const PORT = process.env.PORT || 3001; // ✅ Aggiunta mancante

app.listen(PORT, () => {
  console.log(`🚀 Server avviato su http://localhost:${PORT}`);
});