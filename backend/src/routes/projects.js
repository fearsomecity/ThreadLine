import express from 'express';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { Project } from '../models/Project.js';
import { authenticateToken } from './auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { normalizeProjectPayload } from '../utils/validation.js';

const router = express.Router();
const projectsRateLimit = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 120,
  keyPrefix: 'projects',
});

router.use(projectsRateLimit);

// Helper to match userId stored as either ObjectId or string
const toUserFilter = (uid) => {
  if (mongoose.Types.ObjectId.isValid(uid)) {
    return mongoose.trusted({ $in: [uid, new mongoose.Types.ObjectId(uid)] });
  }
  return uid;
};

const invalidProjectId = (id) => !mongoose.Types.ObjectId.isValid(id);
const projectNotFound = (res) =>
  res.status(404).json({ success: false, error: 'NotFound', message: 'Project not found.' });

// Public read-only access via share token (no auth required)
router.get('/shared/:token', async (req, res) => {
  try {
    if (!/^[A-Za-z0-9_-]{12,128}$/.test(req.params.token)) {
      return res.status(404).json({ success: false, error: 'NotFound', message: 'Shared architecture not found.' });
    }
    const project = await Project.findOne({
      shareToken: req.params.token,
      isPublic: true,
    }).lean();

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'NotFound',
        message: 'Shared architecture not found or link is set to private',
      });
    }

    return res.json({
      success: true,
      project: {
        id: project._id.toString(),
        name: project.name,
        description: project.description || '',
        nodes: project.nodes || [],
        edges: project.edges || [],
        template: project.template || 'blank',
        updatedAt: project.updatedAt,
      },
    });
  } catch (err) {
    console.error('[Shared Project Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to load the shared architecture.' });
  }
});

// Get all projects for current user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const projects = await Project.find({ userId: toUserFilter(req.user.id) })
      .sort({ updatedAt: -1 })
      .lean();
    return res.json({
      success: true,
      projects: projects.map((p) => {
        const { __v, ...rest } = p;
        return {
          ...rest,
          id: p._id.toString(),
          nodeCount: Array.isArray(p.nodes) ? p.nodes.length : 0,
          edgeCount: Array.isArray(p.edges) ? p.edges.length : 0,
        };
      }),
    });
  } catch (err) {
    console.error('[Project List Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to load projects.' });
  }
});

// Create project
router.post('/', authenticateToken, async (req, res) => {
  try {
    const payload = normalizeProjectPayload(req.body, { creating: true });
    if (payload.errors) {
      return res.status(400).json({ success: false, error: 'ValidationError', message: payload.errors[0], details: payload.errors });
    }

    const project = await Project.create({
      userId: mongoose.Types.ObjectId.isValid(req.user.id)
        ? new mongoose.Types.ObjectId(req.user.id)
        : req.user.id,
      ...payload.value,
    });
    return res.status(201).json({ success: true, project: project.toJSON() });
  } catch (err) {
    console.error('[Project Create Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to create the project.' });
  }
});

// Update project
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    if (invalidProjectId(req.params.id)) return projectNotFound(res);
    const payload = normalizeProjectPayload(req.body);
    if (payload.errors) {
      return res.status(400).json({ success: false, error: 'ValidationError', message: payload.errors[0], details: payload.errors });
    }

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, userId: toUserFilter(req.user.id) },
      { $set: payload.value },
      { new: true, runValidators: true }
    );
    if (!project) {
      return projectNotFound(res);
    }
    return res.json({ success: true, project: project.toJSON() });
  } catch (err) {
    console.error('[Project Update Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to update the project.' });
  }
});

// Generate or update share link & visibility for a project
router.post('/:id/share', authenticateToken, async (req, res) => {
  try {
    if (invalidProjectId(req.params.id)) return projectNotFound(res);
    const { isPublic = true, regenerate = false } = req.body || {};
    if (typeof isPublic !== 'boolean' || typeof regenerate !== 'boolean') {
      return res.status(400).json({ success: false, error: 'ValidationError', message: 'Share options must be boolean values.' });
    }
    const existing = await Project.findOne({
      _id: req.params.id,
      userId: toUserFilter(req.user.id),
    });

    if (!existing) {
      return projectNotFound(res);
    }

    if (!existing.shareToken || regenerate) {
      existing.shareToken = `tok_${crypto.randomBytes(24).toString('hex')}`;
    }
    existing.isPublic = Boolean(isPublic);
    await existing.save();

    return res.json({
      success: true,
      shareToken: existing.shareToken,
      isPublic: existing.isPublic,
      project: existing.toJSON(),
    });
  } catch (err) {
    console.error('[Project Share Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to update sharing settings.' });
  }
});

// Delete project
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    if (invalidProjectId(req.params.id)) return projectNotFound(res);
    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: toUserFilter(req.user.id) });
    if (!project) {
      return projectNotFound(res);
    }
    return res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    console.error('[Project Delete Error]:', err);
    return res.status(500).json({ success: false, error: 'ServerError', message: 'Unable to delete the project.' });
  }
});

export default router;

