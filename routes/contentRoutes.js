const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const contentController = require('../controllers/contentController');

router.post('/', upload.single('immagine'), contentController.createContent);
router.get('/', contentController.getContent);
router.delete('/:id', contentController.deleteContent)
router.get('/with-comments', contentController.getContentWithAuthorAndComments); 

module.exports = router;