const express = require('express');
const multer = require('multer');
const bcrypt = require('bcryptjs');
const Artwork = require('../models/uploadArt.model')
const SellerApplication = require('../models/sellerApplication.model');
const User = require('../models/user.model')

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});

const upload = multer({ storage });

router.get("/artworks", async (req, res) => {
  const { sellerId } = req.query;

  try {
    const artworks = await Artwork.find({ sellerId });
    res.status(200).json(artworks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch artworks" });
  }
});

router.delete('/artworks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Artwork.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Artwork not found" });
    }
    res.json({ message: "Artwork deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete artwork", error });
  }
});

router.post('/apply-for-seller', upload.single('selfie'), async (req, res) => {
  try {
    const { username, email, password } = req.body;

    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists!' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      isSeller: false, 
    });
    await newUser.save();

    const newApplication = new SellerApplication({
      ...req.body,
      selfie: req.file ? req.file.path : '',
    });
    await newApplication.save();

    res.status(201).json({ message: 'Application submitted successfully, you can now log in!' });

  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({ message: 'Error submitting application', error });
  }
});

router.get('/admin/seller-applications', async (req, res) => {
  try {
    const applications = await SellerApplication.find();
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications', error });
  }
});

router.patch('/admin/seller-application/:id', async (req, res) => {
  try {
    const { status } = req.body;
    await SellerApplication.findByIdAndUpdate(req.params.id, { status });
    res.json({ message: `Application ${status}` });
  } catch (error) {
    res.status(500).json({ message: 'Error updating application', error });
  }
});

module.exports = router;
