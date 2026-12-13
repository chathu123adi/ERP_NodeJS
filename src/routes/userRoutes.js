const express = require('express');
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware');
const { route } = require('./authRoutes');
const userController = require('../controllers/userController.js');

// router.get("/profile", authMiddleware, (req, res) => {
//     res.json({
//         message: "Welcome to user profile",
//         user: req.user
//     });
// });

router.get("/profile", 
    authMiddleware,
    userController.profile
);

router.put(
    "/profile",
    authMiddleware,
    userController.updateProfile
)

router.put(
    "/changePassword",
    authMiddleware,
    userController.changePassword
)

router.post(
    "/logout",
    authMiddleware,
    
)

module.exports = router;

