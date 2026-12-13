const jwt = require('jsonwebtoken');
const User = require('../models/userModel.js');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Acces denied"
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({message: "Access token missing"});
        }

        //verify the token
        const decodedUser =  jwt.verify(token, process.env.JWT_SECRET)

        //check token blacklist
        const isRevoked = await User.isTokenVerified(token);

        if (isRevoked) {
            return res.status(400).json({message: "Token has been revoked. Please login again"});
        }
        
        req.user = decodedUser
        next()

        // jwt.verify(token, process.env.JWT_SECRET), (err, decodedUser)  => {
        //     
        //     if (err) {
        //         return tatus(401).json({message: "Invalid or expired token"});
        //     }

        //     res.user = decodedUser

        //     next()
        // }
        

    }catch (error){

        return res.status(401).json({
            message: "Invalid or expire token"
        });
    }
}

module.exports = authMiddleware;