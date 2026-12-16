import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mysql from 'mysql2/promise';

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'aurevia_db',
  waitForConnections: true,
  connectionLimit: 10
});

const makeToken = (user) => jwt.sign(
  { id: user.id, email: user.email },
  process.env.JWT_SECRET || 'development_only_change_this_secret',
  { expiresIn: '7d' }
);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(500).json({ status: 'error', message: 'Database connection failed.' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE email = ?', [normalizedEmail]
    );
    if (existing.length) {
      return res.status(409).json({ message: 'An account with this email already exists. Please sign in.' });
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.execute(
      'INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)',
      [fullName.trim(), normalizedEmail, passwordHash]
    );
    const user = { id: result.insertId, fullName: fullName.trim(), email: normalizedEmail };
    return res.status(201).json({ message: 'Account created.', user, token: makeToken(user) });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Server error while creating your account.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }
    const [rows] = await pool.execute(
      'SELECT id, full_name, email, password_hash FROM users WHERE email = ?',
      [email.trim().toLowerCase()]
    );
    if (!rows.length || !(await bcrypt.compare(password, rows[0].password_hash))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    const user = { id: rows[0].id, fullName: rows[0].full_name, email: rows[0].email };
    return res.json({ message: 'Login successful.', user, token: makeToken(user) });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Server error while signing in.' });
  }
});

// Verify the user's login token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Authentication required.' });
  }

  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_SECRET || 'development_only_change_this_secret'
    );
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

// Get the logged-in user's saved locations
app.get('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT attraction_id FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({
      favorites: rows.map((row) => row.attraction_id)
    });
  } catch (error) {
    console.error('Fetch favorites error:', error);
    res.status(500).json({ message: 'Could not load saved locations.' });
  }
});

// Save a location
app.post('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const { attractionId } = req.body;

    if (typeof attractionId !== 'string' || !attractionId.trim()) {
      return res.status(400).json({ message: 'Valid attraction ID required.' });
    }

    await pool.execute(
      'INSERT IGNORE INTO user_favorites (user_id, attraction_id) VALUES (?, ?)',
      [req.user.id, attractionId.trim()]
    );

    res.json({ message: 'Location saved successfully.' });
  } catch (error) {
    console.error('Save favorite error:', error);
    res.status(500).json({ message: 'Could not save location.' });
  }
});

// Remove a saved location
app.delete('/api/favorites/:attractionId', authenticateToken, async (req, res) => {
  try {
    await pool.execute(
      'DELETE FROM user_favorites WHERE user_id = ? AND attraction_id = ?',
      [req.user.id, req.params.attractionId]
    );

    res.json({ message: 'Location removed successfully.' });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ message: 'Could not remove location.' });
  }
});

const PORT = Number(process.env.PORT || 5000);
app.listen(PORT, () => console.log(`Aurevia API running on http://localhost:${PORT}`));
