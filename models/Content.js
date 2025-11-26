// models/Content.js
const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    titolo: { type: String, required: true },
    contenuto: { type: String, required: true },
    dataIns: { type: Date, default: Date.now },
    immagineUrl: { type: String }, // Opzionale
    autoreId: { type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', required: true }
})

module.exports = mongoose.model('Content', contentSchema);