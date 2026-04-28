const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();
const dotenv = require('dotenv');
dotenv.config(); 

router.post('/send-email', async (req, res) => {
  try {

    const { name, email, message, comments } = req.body;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Message from ${name}`,
      text: `From: ${email}\n\n${message}\n\n${comments}`,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ status: 'success' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ status: 'error', error: error.message });
  }
});

module.exports = router;