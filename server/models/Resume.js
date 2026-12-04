import mongoose from 'mongoose';
import { documentContentSchema } from './documentSchema.js';

/**
 * Resume Schema
 * Each resume belongs to a single user (userId) and stores their template + form data.
 */
const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      default: 'Untitled Resume',
    },
    templateId: {
      type: String,
      required: true,
      default: 'modern-blue',
    },
    data: {
      type: documentContentSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
