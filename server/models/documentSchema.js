import mongoose from 'mongoose';

/**
 * Shared sub-schema for personal information, education, projects, and skills.
 * Used by both Resume and CV models so frontend form data saves cleanly.
 */
export const documentContentSchema = {
  personalInfo: {
    fullName: { type: String, default: '' },
    jobTitle: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    photoUrl: { type: String, default: '' },
    summary: { type: String, default: '' },
    nationality: { type: String, default: '' },
    maritalStatus: { type: String, default: '' },
    languagesKnown: { type: String, default: '' },
    declaration: { type: String, default: '' },
  },
  education: [
    {
      id: { type: String },
      degreeTitle: { type: String, default: '' },
      subPoints: [{ type: String }],
    },
  ],
  softSkills: [{ type: String }],
  technicalSkills: [{ type: String }],
  projects: [
    {
      id: { type: String },
      title: { type: String, default: '' },
      subPoints: [{ type: String }],
    },
  ],
  certifications: [{ type: String }],
};
