// models/Comment.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, 
    ref: 'Content', required: true },
  autore: { type: String, required: true },
  testo: { type: String, required: true },
  data: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comment', commentSchema);