const jwt = require('jsonwebtoken')
const { errorHandler } = require('./error.js');

const verifyToken = (req, res, next) => {
    const token = req.cookies.access_token;

    if (!token) {
        return next(errorHandler(401, 'no token provided')) 
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return next (errorHandler(401, 'Unauthorized'))
        }
        req.user = decoded;
        next()
    })
}

module.exports = verifyToken