const bcryptjs = require('bcryptjs')
const User = require('../models/user.model')
const { errorHandler } = require('../utils/error.js')

const updateUser = async (req, res, next) => {
    if (req.user.id !== req.params.userId) {
        return next(errorHandler(403, "You are not allowed to update"));
    }
    try {
        const updateFields = {};

        if (req.body.username) {
            if (req.body.username.length < 7 || req.body.username.length > 20) {
                return next(errorHandler(400, "Username must be 7 - 20 characters"));
            }
            if (req.body.username.includes(' ')) {
                return next(errorHandler(400, "Username cannot have space"));
            }
            if (req.body.username !== req.body.username.toLowerCase()) {
                return next(errorHandler(400, "Username must be lower case"));
            }
            if (!req.body.username.match(/^[a-zA-Z0-9]+$/)) {
                return next(errorHandler(400, "Username can only contain letters and numbers"));
            }
            updateFields.username = req.body.username;
        }

        if (req.body.email) {
            updateFields.email = req.body.email;
        }

        if (req.body.profilePicture) {
            updateFields.profilePicture = req.body.profilePicture;
        }

        if (req.body.password !== undefined) {
            if (req.body.password.trim() === '') {
                return next(errorHandler(400, "Password is required"));
            }
            if (req.body.password.length < 6) {
                return next(errorHandler(400, "Password must be at least 6 characters"));
            }
            updateFields.password = bcryptjs.hashSync(req.body.password, 10);
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.userId,
            { $set: updateFields },
            { new: true }
        );

        const { password, ...rest } = updatedUser._doc;
        res.status(200).json(rest);
    } catch (error) {
        next(error);
    }
}
const deleteUser = async (req, res, next) => {
    if (req.user.id !== req.params.userId) {
        return next(errorHandler(403), "You are not allowed to update user")
    }
    try {
        await User.findByIdAndDelete(req.params.userId) 
        res.status(200).json("User has been deleted")
    } catch (error) {
        next(error)
    }
}

const signOut = async (req, res, next) => {
    try {
        res.clearCookie("access_token", {
            httpOnly: true,
            secure: true,
            sameSite: "None",
          }).status(200).json("User has been signed out");
    } catch (error) {
        next(error)
    }
}

module.exports = { updateUser, deleteUser, signOut, User } 