import express from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { OAuthCode } from '../models/OAuthCode.js';
import { config, getGoogleOAuthConfig, getJwtSecret } from '../config/env.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { isValidEmail } from '../utils/validation.js';

const router = express.Router();
const authRateLimit = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  keyPrefix: 'auth',
});

function generateToken(user) {
  return jwt.sign(
    {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
    },
    getJwtSecret(),
    {
      algorithm: 'HS256',
      audience: 'threadline-web',
      issuer: 'threadline-api',
      expiresIn: '24h',
    }
  );
}

function readCookie(req, name) {
  const cookieHeader = req.get('cookie');
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(';')) {
    const [rawName, ...rawValue] = part.trim().split('=');
    if (rawName === name) {
      try {
        return decodeURIComponent(rawValue.join('='));
      } catch {
        return null;
      }
    }
  }
  return null;
}

function equalValues(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string' || left.length !== right.length) return false;
  return crypto.timingSafeEqual(Buffer.from(left), Buffer.from(right));
}

function hashOneTimeCode(code) {
  return crypto.createHash('sha256').update(code).digest('hex');
}

function redirectToOAuthResult(res, oauth, params) {
  const target = new URL('/auth/callback', oauth.frontendUrl);
  target.hash = new URLSearchParams(params).toString();
  return res.redirect(302, target.toString());
}

// Middleware to verify JWT token
export function authenticateToken(req, res, next) {
  const authHeader = req.get('authorization');
  const [scheme, token] = authHeader?.split(' ') || [];

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ success: false, error: 'Unauthorized', message: 'Token required' });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret(), {
      algorithms: ['HS256'],
      audience: 'threadline-web',
      issuer: 'threadline-api',
    });
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({ success: false, error: 'Unauthorized', message: 'Invalid or expired token' });
  }
}

// @route   POST /api/auth/register
// @desc    Register new user with email and password
router.post('/register', authRateLimit, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Name, email, and password are required',
      });
    }

    const normalizedName = typeof name === 'string' ? name.trim() : '';
    if (normalizedName.length < 2 || normalizedName.length > 80) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Name must be between 2 and 80 characters.',
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Enter a valid email address.',
      });
    }

    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Password must be between 8 and 128 characters.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'Conflict',
        message: 'Unable to create an account with those details.',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name: normalizedName,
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
    if (err?.code === 11000) {
      return res.status(409).json({
        success: false,
        error: 'Conflict',
        message: 'Unable to create an account with those details.',
      });
    }
    return res.status(500).json({
      success: false,
      error: 'ServerError',
      message: 'Unable to create an account right now.',
    });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user with email and password
router.post('/login', authRateLimit, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Email and password are required',
      });
    }

    if (!isValidEmail(email) || typeof password !== 'string' || password.length > 128) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Invalid email or password.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Invalid email or password.',
      });
    }

    if (!user.password) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Invalid email or password.',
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
      message: 'Unable to sign in right now.',
    });
  }
});

// @route   GET /api/auth/google
// @desc    Start Google OpenID Connect authorization-code flow
router.get('/google', authRateLimit, (req, res) => {
  const oauth = getGoogleOAuthConfig();
  if (!oauth) {
    return res.status(503).json({
      success: false,
      error: 'OAuthUnavailable',
      message: 'Google sign-in is not configured for this environment.',
    });
  }

  const state = crypto.randomBytes(32).toString('base64url');
  res.cookie('threadline_oauth_state', state, {
    httpOnly: true,
    secure: config.isProduction,
    sameSite: 'lax',
    maxAge: 10 * 60 * 1000,
    path: '/api/auth/google',
  });

  const authorizationUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authorizationUrl.searchParams.set('client_id', oauth.clientId);
  authorizationUrl.searchParams.set('redirect_uri', oauth.redirectUri);
  authorizationUrl.searchParams.set('response_type', 'code');
  authorizationUrl.searchParams.set('scope', 'openid profile email');
  authorizationUrl.searchParams.set('state', state);
  authorizationUrl.searchParams.set('prompt', 'select_account');

  return res.redirect(302, authorizationUrl.toString());
});

// @route   GET /api/auth/google/callback
// @desc    Verify Google identity and issue a short-lived SPA handoff code
router.get('/google/callback', async (req, res) => {
  const oauth = getGoogleOAuthConfig();
  if (!oauth) {
    return res.status(503).send('Google sign-in is not configured for this environment.');
  }

  const expectedState = readCookie(req, 'threadline_oauth_state');
  const receivedState = typeof req.query.state === 'string' ? req.query.state : '';
  res.clearCookie('threadline_oauth_state', { path: '/api/auth/google' });

  if (!equalValues(expectedState, receivedState)) {
    return redirectToOAuthResult(res, oauth, { error: 'oauth_state_invalid' });
  }

  if (req.query.error || typeof req.query.code !== 'string' || req.query.code.length > 2_000) {
    return redirectToOAuthResult(res, oauth, { error: 'google_signin_cancelled' });
  }

  try {
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: req.query.code,
        client_id: oauth.clientId,
        client_secret: oauth.clientSecret,
        redirect_uri: oauth.redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenResponse.json().catch(() => null);
    if (!tokenResponse.ok || !tokenData?.access_token) throw new Error('Google token exchange failed');

    const profileResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await profileResponse.json().catch(() => null);
    const normalizedEmail = typeof profile?.email === 'string' ? profile.email.toLowerCase().trim() : '';

    if (
      !profileResponse.ok ||
      typeof profile?.sub !== 'string' ||
      profile.sub.length > 255 ||
      !profile.email_verified ||
      !isValidEmail(normalizedEmail)
    ) {
      throw new Error('Google did not return a verified identity');
    }

    let user = await User.findOne({ googleId: profile.sub });
    if (!user) {
      const existingByEmail = await User.findOne({ email: normalizedEmail });
      if (existingByEmail?.googleId && existingByEmail.googleId !== profile.sub) {
        throw new Error('Email is already linked to a different Google account');
      }

      if (existingByEmail) {
        existingByEmail.googleId = profile.sub;
        if (!existingByEmail.avatar && typeof profile.picture === 'string') existingByEmail.avatar = profile.picture;
        await existingByEmail.save();
        user = existingByEmail;
      } else {
        user = await User.create({
          name: typeof profile.name === 'string' && profile.name.trim() ? profile.name.trim().slice(0, 80) : normalizedEmail.split('@')[0],
          email: normalizedEmail,
          googleId: profile.sub,
          provider: 'google',
          avatar: typeof profile.picture === 'string' ? profile.picture : '',
        });
      }
    }

    const handoffCode = crypto.randomBytes(32).toString('base64url');
    await OAuthCode.create({
      codeHash: hashOneTimeCode(handoffCode),
      userId: user._id,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    return redirectToOAuthResult(res, oauth, { code: handoffCode });
  } catch (err) {
    console.error('[Google OAuth Error]:', err.message);
    return redirectToOAuthResult(res, oauth, { error: 'google_signin_failed' });
  }
});

// @route   POST /api/auth/oauth/exchange
// @desc    Exchange one-time OAuth handoff code for a Threadline JWT
router.post('/oauth/exchange', authRateLimit, async (req, res) => {
  const code = typeof req.body?.code === 'string' ? req.body.code : '';
  if (!/^[A-Za-z0-9_-]{32,256}$/.test(code)) {
    return res.status(400).json({ success: false, error: 'BadRequest', message: 'Invalid sign-in response.' });
  }

  try {
    const handoff = await OAuthCode.findOneAndDelete({
      codeHash: hashOneTimeCode(code),
      expiresAt: { $gt: new Date() },
    });
    if (!handoff) {
      return res.status(401).json({ success: false, error: 'Unauthorized', message: 'This sign-in link has expired. Please try again.' });
    }

    const user = await User.findById(handoff.userId);
    if (!user) {
      return res.status(401).json({ success: false, error: 'Unauthorized', message: 'Unable to complete sign-in.' });
    }

    return res.json({
      success: true,
      message: 'Signed in with Google.',
      token: generateToken(user),
      user: user.toJSON(),
    });
  } catch (err) {
    console.error('[OAuth Exchange Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to complete Google sign-in.' });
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
    console.error('[Current User Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to load the current user.' });
  }
});

export default router;
