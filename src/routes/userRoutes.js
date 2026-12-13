const express = require('express');
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware');
const { route } = require('./authRoutes');
const userController = require('../controllers/userController.js');
const authorizeRole = require('../middleware/authorizeRole.JS');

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

router.get(
    '/admin/dashboard',
    authMiddleware,
    authorizeRole('admin'),
    (req, res) => {
        return res.status(200).json({
            message: "Welocome Admin",
            user: req.user
        });
    }
    // adminController.dashboard
)

router.get(
    '/manager/dashboard',
    authMiddleware,
    authorizeRole('admin'),
    (req, res) => {
        return res.status(200).json({
            message: "Welocome Manager",
            user: req.user
        });
    }
    // adminController.dashboard
)

router.post(
    '/product',
    authMiddleware,
    authorizeRole('admin, manager'),
    (req, res) => {
        return res.status(200).json({
            message: "Product added"
        });
    }
    // productController.product
)

router.get(
    '/product',
    authMiddleware,
    (req, res) => {
        return res.status(200).json({
            message: "Product Page"
        });
    }
    // productController.getProduct
)

module.exports = router;

