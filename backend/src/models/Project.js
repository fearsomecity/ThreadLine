import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    nodes: {
      type: Array,
      default: [],
    },
    edges: {
      type: Array,
      default: [],
    },
    template: {
      type: String,
      default: 'blank',
    },
    status: {
      type: String,
      default: 'healthy',
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.methods.toJSON = function () {
  const proj = this.toObject();
  proj.id = proj._id.toString();
  proj.nodeCount = Array.isArray(proj.nodes) ? proj.nodes.length : 0;
  proj.edgeCount = Array.isArray(proj.edges) ? proj.edges.length : 0;
  delete proj.__v;
  return proj;
};

export const Project = mongoose.model('Project', projectSchema);
