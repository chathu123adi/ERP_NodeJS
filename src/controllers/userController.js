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