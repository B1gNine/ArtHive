const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    }, 
    password:{
        type: String,
        required: true,
    },
    profilePicture: {
        type: String,
        default: 'https://i.pinimg.com/736x/2c/f5/58/2cf558ab8c1f12b43f7326945672805e.jpg'
    },
    isSeller:{
        type: Boolean,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
}, {timestamps: true}
)

const User = mongoose.model('User', userSchema)
module.exports = User;