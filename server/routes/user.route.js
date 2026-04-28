const express = require('express')
const router = express.Router()
const User = require('../models/user.model')
const { updateUser, deleteUser, signOut } = require('../controllers/user.controller')
const verifyToken = require('../utils/verifyUser')

router.get("/user", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to get user" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json("User not found");
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});
router.put("/update/:userId", verifyToken, updateUser)
router.delete("/delete/:userId", verifyToken, deleteUser)
router.post('/signout', signOut)

module.exports = router