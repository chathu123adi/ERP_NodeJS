const User = require('../models/userModel.js');
const bcyrpt = require('bcrypt');
const JWT = require('jsonwebtoken');

exports.profile = async (req, res) => {
    try {
        
        const id = req.user.id;
        const user = await User.findById(id);

        if (!user) return res.status(404).json({message: 'User not found'});

        return res.status(200).json({
            message: "Profile retireved successfully",
            user: user
        });

    }catch (error) {
        return res.status(500).json({message: "Server error"});
    }
}

exports.updateProfile = async(req, res) => {
    try {
        const {name, email} = req.body;

        //validate name
        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }
        
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({message: "Invalid email address"});
        }

        const id = req.user.id;
        
        const updateddUser = await User.updateProfile(
            id,
            name.trim(), 
            email.trim().toLowerCase()
        );

        return res.status(200).json({
            message: "Profile update successfuly",
            affectedRows: updateddUser.affectedRows
        });

    }catch (err) {
        console.log(err);

        if (err.code == 'ER_DUP_ENTRY') {
            return res.status(409).json({message: 'Email already exist'});
        }

        return res.status(500).json({message: 'Server Error'});
    }

}

exports.changePassword = async (req, res) => {
    try {
        const {currentPwd, newPassword} = req.body

        //validate input
        if(!currentPwd || !newPassword) {
            return res.status(400).json({message: 'Current Passowrd and new passowrd are required.'});
        }

        if (currentPwd.lenght < 8 ){
            return res.status(400).json({message: 'New password must be at least 8 characters.'});
        }

        //get the authenticated user id
        const userId = req.user.id;

        //fetch the user from database
        const checkedUser = await User.findById(userId);

        // verify the current password
        const isMatch = await bcyrpt.compare(
            currentPwd,
            checkedUser[0].password
        )

        if (!isMatch) {
            return res.status(400).json({message: 'Current Password is incorect'});
        }

        //hashed new password
        const hashedPwd = await bcyrpt.hash(newPassword, 12);

        // 6. Update database
        const result = await User.changePassword(hashedPwd, userId);

        if (result.affectedRows == 0){
            return res.status(500).json({message: 'Password could not be updated '});
        }

        return res.status(200).json({message: 'Password changed successfully'});

    }catch (error) {
        console.log("Error", error);

        return res.status(500).json({message: "Server Error"});
    }
}