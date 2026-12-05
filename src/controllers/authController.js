const User = require('../models/userModel.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


//REGISTER
exports.register = async (req, res) => {
    const {name, email, password} = req.body;

    try {
        
        const hashedPwd = await bcrypt.hash(password, 12);
        
        await User.create(name, email, hashedPwd);
        console.log('hashedPwd', hashedPwd);
        return res.status(201).json({message: 'User registered successfully'});

    } catch (error) {
        console.log('error', error);
        return res.status(500).json({message: 'Registration failed'});
    }
}

//LOGIN
exports.login = async (req, res) => {
    const {email, password} = req.body;

    console.log('email', email);

    try{
        const user = await User.login(email, password)

        console.log('user', user);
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
                email: user.email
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
                email: user.email
            }
        });


    } catch (error) {
        console.log(error);
        return res.status(500).json({message: 'Server error'});
    }
};