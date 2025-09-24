// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const taskRoutes = require('./src/routes/taskRoutes');

// --- DATABASE CONNECTION ---
// Choose ONE connection method based on your database

// For MongoDB (using Mongoose)
// const mongoose = require('mongoose');
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('MongoDB connected successfully.'))
//   .catch(err => console.error('MongoDB connection error:', err));


// For MySQL (using mysql2)
const mysql = require('mysql2/promise');
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
// Test connection
db.getConnection()
  .then(connection => {
    console.log('MySQL connected successfully.');
    connection.release();
  })
  .catch(err => console.error('MySQL connection error:', err));
// You'll need to pass 'db' to your models if using MySQL.
// This example is simplified and assumes the model handles its own connection.


// --- APP SETUP ---
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })); // To parse URL-encoded bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// --- ROUTES ---
app.use('/', taskRoutes);

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});