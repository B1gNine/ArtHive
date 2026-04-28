const User = require("../models/user.model");
const bcrypt = require('bcryptjs');
const { errorHandler } = require("../utils/error");
const jwt = require('jsonwebtoken');
const SellerApplication =require('../models/sellerApplication.model')

const signup = async (req, res, next) => {
    const { username, email, password, confirmPassword } = req.body;
    if (!username || !email || !password || !confirmPassword || username === "" || email === "" || password === "" || confirmPassword === "") {
        next(errorHandler(400, "All fields are required!"))
    }
    if (password !== confirmPassword) {
        return next(errorHandler(400, "Passwords do not match!"));
    }
    const hashedPassword = bcrypt.hashSync(password, 10)
    const newUser = new User({
        username, email, password: hashedPassword,
    });
    try{
        await newUser.save();
    res.json({message: "Signup successfull!"});
    }catch (error){
       next(errorHandler(500, "Invalid data!"))
    }   
}

const signin = async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password || email === "" || password === "") {
        return next(errorHandler(400, "All fields are required!"))
    }
    try{
        const validUser = await User.findOne({ email })
        if (!validUser) {
            return next(errorHandler(404, "Invalid Email!"))
        }
        const validPassword = bcrypt.compareSync(password, validUser.password);
        if(!validPassword){
            return next(errorHandler(400, "Invalid Password!"))
        }
        const sellerApplication = await SellerApplication.findOne({ email, status: 'Accepted' });
        if (sellerApplication && !validUser.isSeller) {
            await User.updateOne({ email }, { isSeller: true });
            validUser.isSeller = true; 
        }
        const token = jwt.sign(
            { id: validUser._id, isSeller: validUser.isSeller, isAdmin: validUser.isAdmin }, 
            process.env.JWT_SECRET
        );
            const {password: pass, ...rest} = validUser._doc

            // console.log("Sending Response:", { user: { ...rest, isSeller: validUser.isSeller } });

            res.status(200)
            .cookie('access_token', token, { httpOnly: true, secure: false, sameSite: "Lax" })
            .json({ user: rest, isSeller: validUser.isSeller, isAdmin: validUser.isAdmin })
    }catch (error) {
        console.error("Error signining In:", error);
        return next(error)
    }
}

const google = async (req, res, next) => {
    const { email, name, googlePhotoUrl } = req.body;
    try{
        const user = await User.findOne ({ email});
        if (user) {
           const token = jwt.sign({ id: user._id}, process.env.JWT_SECRET);
           const { password, ...rest } = user._doc;
           res.status(200).cookie('access_token', token, {
                httpOnly: true,
           }).json(rest)
           }
           else {
            const generatedPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
            const hashedPassword = bcrypt.hashSync(generatedPassword, 10);
            const newUser = new User({ 
                username: name.toLowerCase().split(" ").join(" ") + Math.random().toString(9).slice(-4),
                email,
                password: hashedPassword,
                profilePicture: googlePhotoUrl
            })
            await newUser.save().catch(error => next(error));
            const token = jwt.sign({ id: newUser._id}, process.env.JWT_SECRET);
            const { password, ...rest } = newUser._doc;
            res.status(200)
            .cookie('access_token', token, {
                httpOnly: true,
            }).json(rest);
        }

    } catch (error) {
        next (error);
    }
}

module.exports = { signup, signin, google }