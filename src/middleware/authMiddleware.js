const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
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

        const decodedUser =  jwt.verify(token, process.env.JWT_SECRET)

        console.log('decode', decodedUser);
        res.user = decodedUser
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
        console.log('error', error);
        return res.status(401).json({
            message: "Invalid or expire token"
        });
    }
}

module.exports = authMiddleware;