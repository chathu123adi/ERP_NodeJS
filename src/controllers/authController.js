const User = require('../models/userModel.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');


//REGISTER
exports.register = async (req, res) => {
    const {name, email, password} = req.body;

    try {
        
        const hashedPwd = await bcrypt.hash(password, 12);
        
        await User.create(name, email, hashedPwd);
        
        return res.status(201).json({message: 'User registered successfully'});

    } catch (error) {
        
        return res.status(500).json({message: 'Registration failed'});
    }
}

//LOGIN
exports.login = async (req, res) => {
    const {email, password} = req.body;

    try{
        const user = await User.login(email, password)
        
        if (!user) {
            return res.status(401).json({message: 'Invalid email or password'});
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        )
        
        if (!isMatch) {
            return res.status(401).json({message: 'Invalid email or password'});
        }

        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                email: user.email,
                role : user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        res.json ({
            message: 'Login successfully',
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });


    } catch (error) {
        return res.status(500).json({message: 'Server error'});
    }
};

exports.logout = async (req, res) => {
    try {
        // extract JWT from autherization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(400).json({message: 'Invalid token'});
        }
        
        const token = authHeader.split(" ")[1];

        //verify the token from 
        const decodeToken = jwt.decode(token);
        const expirationTime = new Date(decodeToken.exp * 1000); 

        
        const tokenHashed = crypto
                .createHash('sha256')
                .update(token)
                .digest('hex');

        
        
        // save revoked token in backlist
        const result = await User.revokeToken(tokenHashed, expirationTime)
        
        if (!result) {
            return res.status(400).json({message: 'Server Error'});
        }

        return res.status(200).json({message: 'User logout'});

    }catch (error) {
        return res.status(500).json({message: 'Server Error'});
    }
}