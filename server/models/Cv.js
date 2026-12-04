import mongoose from 'mongoose';
import { documentContentSchema } from './documentSchema.js';

/**
 * CV Schema
 * Stores academic and detailed CVs belonging to a specific user.
 */
const cvSchema = new mongoose.Schema(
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
      default: 'Untitled Academic CV',
    },
    templateId: {
      type: String,
      required: true,
      default: 'academic-cv',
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

const Cv = mongoose.model('Cv', cvSchema);
export default Cv;
