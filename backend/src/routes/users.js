const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../utils/db');
require('dotenv').config();

// Register user
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const [existingUser ] = await pool.query('SELECT * FROM Users WHERE email = ?', [email]);
    if (existingUser .length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    const password_hash = await bcrypt.hash(password, 10);
    await pool.query('INSERT INTO Users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', [name, email, password_hash, role]);
    res.status(201).json({ message: 'User  registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Login user
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM Users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;