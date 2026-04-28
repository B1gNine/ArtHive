const express = require('express');
const multer = require('multer');
const path = require('path');
const Artwork = require('../models/uploadArt.model');

const router = express.Router();

router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const artworks = await Artwork.find({ category });

    if (!artworks.length) {
      return res.status(404).json({ message: "No artworks found in this category" });
    }

    res.status(200).json(artworks);
  } catch (error) {
    console.error('Error fetching artworks by category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Set up storage engine for Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage: storage });

// Upload artwork
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, description, category, price, sellerId } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    // if (!seller) {
    //   return res.status(400).json({ message: "Seller ID is required" });
    // }

    if (!image) {
      return res.status(400).json({ error: 'Image upload failed' });
    }

    const newArtwork = new Artwork({
      name,
      description,
      category,
      price,
      image,
      sellerId: req.body.sellerId,
    });

    await newArtwork.save();
    res.status(201).json({ message: 'Artwork uploaded successfully', artwork: newArtwork });
  } catch (error) {
    console.error('Error uploading artwork:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
