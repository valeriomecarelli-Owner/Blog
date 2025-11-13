const mongoose = require('mongoose');
const Content = require('../models/Content');
const User = require('../models/User');

const createContent = async (req, res) => {
  console.log('Dati ricevuti dal frontend:', req.body); // ✅ Aggiunto per debug
  try {
    const { titolo, contenuto, autoreId } = req.body;

    if (!titolo || !contenuto || !autoreId) {
      return res.status(400).json({ message: 'Tutti i campi sono obbligatori, incluso autoreId' });
    }

    if (!mongoose.Types.ObjectId.isValid(autoreId)) {
      return res.status(400).json({ message: 'autoreId non è un ObjectId valido' });
    }

    const immagineUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const content = new Content({
      titolo,
      contenuto,
      immagineUrl,
      autoreId: new mongoose.Types.ObjectId(autoreId) // ✅ Converte in ObjectId
    });

    await content.save();

    // Prova la populate
    const populatedContent = await Content.findById(content._id).populate('autoreId');
    console.log('Contenuto popolato:', populatedContent);

    res.status(201).json(populatedContent);
  } catch (error) {
    console.error('Errore nel salvataggio del post:', error); // ✅ Logga l'errore
    res.status(500).json({ message: error.message });
  }
};

const getContent = async (req, res)=> {
    try {
        const contents = await Content.find().populate('autoreId');
        res.json(contents);
    } catch (error) {
        res.status(500).json({message: error.message})
    }
};

const deleteContent = async (req, res)=> {
    try {
        const { id } = req.params;
        await Content.findByIdAndDelete(id);   
        res.json({ message: 'Post eliminato correttamente' });
        
    } catch (error) {
        console.error('Errore nell’eliminazione del post:', error);
        res.status(500).json({ message: error.message });
    }
};

const getContentWithAuthorAndComments = async (req, res) => {
  try {
    const contents = await Content.aggregate([
      {
        $lookup: {
          from: 'users', // Nome della collezione (non del modello)
          localField: 'autoreId',
          foreignField: '_id',
          as: 'autore'
        }
      },
      {
        $lookup: {
          from: 'comments', // Nome della collezione
          localField: '_id',
          foreignField: 'postId',
          as: 'commenti'
        }
      },
      {
        $addFields: {
          conteggioCommenti: { $size: '$commenti' }
        }
      }
    ]);

    res.json(contents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
    createContent,
    getContent,
    deleteContent,
    getContentWithAuthorAndComments
};