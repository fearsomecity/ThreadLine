import mongoose from 'mongoose';

/**
 * A short-lived, single-use bridge between the backend OAuth callback and the
 * SPA. Only a SHA-256 digest is stored, so a database read cannot mint a login.
 */
const oauthCodeSchema = new mongoose.Schema(
  {
    codeHash: { type: String, required: true, unique: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: true }
);

export const OAuthCode = mongoose.model('OAuthCode', oauthCodeSchema);
