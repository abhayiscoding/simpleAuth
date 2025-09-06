const express = require("express");
const { register, login } = require('../controllers/authController');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

module.exports = router;






// // @route   POST /api/auth/register
// // @desc    Register a new user
// router.post('/register', async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         // Chekc if user exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ message: 'User already exists' });
//         }

//         // Create new user
//         const user = await User.create({ email, password });
        
//         // Generate JWT
//         const token = jwt.sign(
//             { userId: user._id },
//             process.env.JWT_SECRET,
//             { expiresIn: '1d'}
//         )

//         // Send response with token
//         res.status(201).json({
//             message: "User created successfully",
//             token,
//             user: { id: user._id, email: user.email }
//         });
//     } catch (error) {
//         res.status(500).json({ message: 'Server erro during registration', error: error.message });
//     }
// });

// // @route   POST /api/auth/login
// // @desc    Login user
// router.post('/login', async (req, res) => {
//     try {
//         const { email, password } = req.body;
        
//         // Check if user exists and password
//         const user = await User.findOne({ email }).select('+password');;
//         if (!user) {
//             return res.status(401).json({ message: 'Invalid email' });
//         } else if (!(await user.correctPassword(password, user.password))) {
//             return res.status(401).json({ message: 'Invalid password' });
//         }

//         // Generate JWT
//         const token = jwt.sign(
//             { userId: user._id },
//             process.env.JWT_SECRET,
//             { expiresIn: '1d'}
//         )

//         // Send response with token
//         res.status(201).json({
//             message: "Logged in successfully",
//             token,
//             user: { id: user._id, email: user.email }
//         });        

//     } catch (error) {
//         res.status(500).json({ message: 'Server error during login', error: error.message });
//     }
// });


// module.express = router;