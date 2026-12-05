const User = require('../models/userModel.js');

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