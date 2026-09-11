import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'threadline_dev_secret_jwt_key_2026';

function generateToken(user) {
  return jwt.sign(
    {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Middleware to verify JWT token
export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, error: 'Unauthorized', message: 'Token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ success: false, error: 'Forbidden', message: 'Invalid or expired token' });
    }
    req.user = decoded;
    next();
  });
}

// @route   POST /api/auth/register
// @desc    Register new user with email and password
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Name, email, and password are required',
      });
    }

    if (typeof password !== 'string' || password.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Password cannot be empty or only whitespace',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Password must be at least 6 characters long',
      });
    }

    if (password.length > 128) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Password cannot exceed 128 characters',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'Conflict',
        message: 'An account with this email already exists. Please sign in instead.',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      provider: 'email',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=222&color=fff`,
    });

    const token = generateToken(user);

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: user.toJSON(),
    });
  } catch (err) {
    console.error('[Register Error]:', err);
    return res.status(500).json({
      success: false,
      error: 'ServerError',
      message: err.message || 'Failed to register user',
    });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user with email and password
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Email and password are required',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'No account found with this email address.',
      });
    }

    if (!user.password) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Invalid credentials. Please register or reset password.',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Invalid password. Please try again.',
      });
    }

    const token = generateToken(user);

    return res.json({
      success: true,
      message: 'Signed in successfully',
      token,
      user: user.toJSON(),
    });
  } catch (err) {
    console.error('[Login Error]:', err);
    return res.status(500).json({
      success: false,
      error: 'ServerError',
      message: err.message || 'Failed to sign in',
    });
  }
});


// @route   GET /api/auth/me
// @desc    Get currently authenticated user
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'NotFound', message: 'User not found' });
    }
    return res.json({ success: true, user: user.toJSON() });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'ServerError', message: err.message });
  }
});

export default router;
