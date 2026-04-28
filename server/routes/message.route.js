const express = require("express");
const router = express.Router();
const Message = require("../models/message.model");
const User = require("../models/user.model");
const verifyToken = require('../utils/verifyUser')

router.post("/", async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    const saved = await newMessage.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.get("/inbox/:userId", async (req, res) => {
    try {
      const userId = req.params.userId;
      const messages = await Message.find({
        $or: [{ sender: userId }, { receiver: userId }]
      })
        .sort("-createdAt")
        .populate("sender receiver", "username profilePicture");
  
      const conversations = new Map();
  
      messages.forEach((msg) => {
        const otherUser =
          msg.sender._id.toString() === userId
            ? msg.receiver
            : msg.sender;
  
        if (!conversations.has(otherUser._id.toString())) {
          conversations.set(otherUser._id.toString(), {
            user: otherUser,
            lastMessage: msg,
          });
        }
      });
  
      res.status(200).json(Array.from(conversations.values()));
    } catch (err) {
      res.status(500).json(err.message);
    }
});

router.get("/:user1/:user2", async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.params.user1, receiver: req.params.user2 },
        { sender: req.params.user2, receiver: req.params.user1 },
      ],
    }).sort("createdAt");
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.delete("/:messageId", verifyToken, async (req, res) => {
    try {
      const message = await Message.findById(req.params.messageId);
      if (!message) return res.status(404).json("Message not found");
        
      if (
        message.sender.toString() !== req.user.id &&
        message.receiver.toString() !== req.user.id
      ) {
        return res.status(403).json("You can only delete your own messages");
      }

      await message.deleteOne();
      res.status(200).json("Message deleted successfully");
    } catch (err) {
      res.status(500).json(err.message);
    }
  });

  router.put("/markAsRead", async (req, res) => {
    const { sender, receiver } = req.body;
    try {
      await Message.updateMany(
        { sender, receiver, isRead: false },
        { $set: { isRead: true } }
      );
      res.status(200).json({ message: "Messages marked as read" });
    } catch (err) {
      res.status(500).json(err);
    }
  });

module.exports = router;
