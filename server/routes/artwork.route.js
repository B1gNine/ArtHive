const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const Artwork = require('../models/uploadArt.model')

// router.get("/seller", async (req, res) => {
//     try {
//       const { sellerId } = req.query;
  
//       if (!sellerId) {
//         return res.status(400).json({ error: "Seller ID is required" });
//       }
  
//       const artworks = await Artwork.find({ sellerId });
  
//       if (!artworks.length) {
//         return res.status(404).json({ message: "No artworks found for this seller" });
//       }
  
//       res.status(200).json(artworks);
//     } catch (error) {
//       console.error("Error fetching seller artworks:", error);
//       res.status(500).json({ error: "Internal server error" });
//     }
// });

router.get('/category/:category', async (req, res) => {
    try {
      const { category } = req.params;
  
      const artworks = await Artwork.find({ category: new RegExp(`^${category}$`, "i") });
  
      if (!artworks.length) {
        return res.status(404).json({ message: "No artworks found in this category" });
      }
  
      res.status(200).json(artworks);
    } catch (error) {
      console.error('Error fetching artworks by category:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });


module.exports = router