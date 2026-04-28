const express = require('express');
const router = express.Router();
const SellerApplication = require('../models/sellerApplication.model'); 
const User = require('../models/user.model');
const Artwork = require('../models/uploadArt.model');
// const Report = require('../models/report.model');

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('firstName lastName phone email isSeller');
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/seller-applications', async (req, res) => {
  try {
    const applications = await SellerApplication.find();
    res.status(200).json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/seller-application/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await SellerApplication.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (status === 'approved') {
      await User.findOneAndUpdate(
        { email: application.email },
        { isSeller: true },
        { new: true }
      );
    }

    res.status(200).json({ message: 'Application updated', application });
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/sellers', async (req, res) => {
  try {
    const sellers = await User.find({ isSeller: true });
    res.status(200).json(sellers);
  } catch (error) {
    console.error('Error fetching sellers:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/seller/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Seller deleted' });
  } catch (error) {
    console.error('Error deleting seller:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/buyers', async (req, res) => {
  try {
    const buyers = await User.find({ isSeller: false });
    res.status(200).json(buyers);
  } catch (error) {
    console.error('Error fetching buyers:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/artworks', async (req, res) => {
  try {
    const artworks = await Artwork.find();
    res.status(200).json(artworks);
  } catch (error) {
    console.error('Error fetching artworks:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/artwork/:id', async (req, res) => {
  try {
    await Artwork.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Artwork deleted' });
  } catch (error) {
    console.error('Error deleting artwork:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// router.get('/reports', async (req, res) => {
//   try {
//     const reports = await Report.find();
//     res.status(200).json(reports);
//   } catch (error) {
//     console.error('Error fetching reports:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// router.delete('/report/:id', async (req, res) => {
//   try {
//     await Report.findByIdAndDelete(req.params.id);
//     res.status(200).json({ message: 'Report resolved and removed' });
//   } catch (error) {
//     console.error('Error resolving report:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

module.exports = router;
