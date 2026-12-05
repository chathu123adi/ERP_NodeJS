const express = require('express');
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware');
const { route } = require('./authRoutes');

router.get("/profile", authMiddleware, (req, res) => {
    res.json({
        message: "Welcome to user profile",
        user: req.user
    });
});

module.exports = router;

