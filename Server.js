const express = require('express');
const cors = require('cors');

const authRoutes = require('./Routes/authRoutes');
// Fixed: Changed 'verifyToken' to match the variable name below
const verifyToken = require('./Middleware/authMiddleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send("JWT Authentication Server is  🏃‍♀️‍➡️ "); 
});

// Auth routes
app.use('/api/route', authRoutes);

// Protected route
app.get("/profile", verifyToken, (req, res) => {
    res.status(200).json({message: "Welcome to your profile", user: req.user});
});

// Another protected Route Example
app.get("/dashboard", verifyToken, (req, res) => {
    res.status(200).json({success: true, message: "Dashboard Access Granted", user: req.user});
});

// Invalid route handler
app.use((req, res) => {
    res.status(404).json({success: false, message: "Route not found"});
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running. on port http://localhost:5000 ${PORT}`);
});