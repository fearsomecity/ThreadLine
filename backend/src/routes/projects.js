import express from 'express';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { Project } from '../models/Project.js';
import { authenticateToken } from './auth.js';

const router = express.Router();

// Helper to match userId stored as either ObjectId or string
const toUserFilter = (uid) => {
  if (mongoose.Types.ObjectId.isValid(uid)) {
    return { $in: [uid, new mongoose.Types.ObjectId(uid)] };
  }
  return uid;
};

// Public read-only access via share token (no auth required)
router.get('/shared/:token', async (req, res) => {
  try {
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
    return res.status(500).json({ success: false, error: 'ServerError', message: err.message });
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
      projects: projects.map((p) => ({
        ...p,
        id: p._id.toString(),
        nodeCount: Array.isArray(p.nodes) ? p.nodes.length : 0,
        edgeCount: Array.isArray(p.edges) ? p.edges.length : 0,
      })),
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'ServerError', message: err.message });
  }
});

// Create project
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, description, nodes, edges, template } = req.body;
    const project = await Project.create({
      userId: mongoose.Types.ObjectId.isValid(req.user.id)
        ? new mongoose.Types.ObjectId(req.user.id)
        : req.user.id,
      name: name || 'Untitled Architecture',
      description: description || '',
      nodes: nodes || [],
      edges: edges || [],
      template: template || 'blank',
    });
    return res.status(201).json({ success: true, project: project.toJSON() });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'ServerError', message: err.message });
  }
});

// Update project
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { name, description, nodes, edges } = req.body;
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, userId: toUserFilter(req.user.id) },
      { $set: { ...(name && { name }), ...(description !== undefined && { description }), ...(nodes && { nodes }), ...(edges && { edges }) } },
      { new: true }
    );
    if (!project) {
      return res.status(404).json({ success: false, error: 'NotFound', message: 'Project not found' });
    }
    return res.json({ success: true, project: project.toJSON() });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'ServerError', message: err.message });
  }
});

// Generate or update share link & visibility for a project
router.post('/:id/share', authenticateToken, async (req, res) => {
  try {
    const { isPublic = true, regenerate = false } = req.body || {};
    const existing = await Project.findOne({
      _id: req.params.id,
      userId: toUserFilter(req.user.id),
    });

    if (!existing) {
      return res.status(404).json({ success: false, error: 'NotFound', message: 'Project not found' });
    }

    if (!existing.shareToken || regenerate) {
      existing.shareToken = `tok_${crypto.randomBytes(10).toString('hex')}`;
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
    return res.status(500).json({ success: false, error: 'ServerError', message: err.message });
  }
});

// Delete project
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: toUserFilter(req.user.id) });
    if (!project) {
      return res.status(404).json({ success: false, error: 'NotFound', message: 'Project not found' });
    }
    return res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'ServerError', message: err.message });
  }
});

export default router;

