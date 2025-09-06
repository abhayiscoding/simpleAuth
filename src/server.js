require('dotenv').config();
const express = require("express");
const cors = require("cors");
const authRoutes = require('./routes/auth');
// const connectDB = require("../config/database");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes involves api/auth/login, api/auth/register
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ message: 'Auth Server with Prisma is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});