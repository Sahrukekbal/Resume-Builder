import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

/**
 * Creates standard CRUD + duplicate routes for a Mongoose document model (Resume or Cv).
 * Every route enforces user ownership so users can only access their own documents.
 */
export function createDocumentRoutes(Model, docTypeLabel) {
  const router = express.Router();

  // Require authentication for all document routes
  router.use(protect);

  // Format database record consistently for the React frontend
  const formatDoc = (doc) => ({
    id: doc._id.toString(),
    type: docTypeLabel,
    title: doc.title,
    templateId: doc.templateId,
    data: doc.data,
    updatedAt: doc.updatedAt
      ? new Date(doc.updatedAt).toLocaleDateString()
      : new Date().toLocaleDateString(),
  });

  // GET / — List all documents belonging to the logged-in user
  router.get('/', async (req, res) => {
    try {
      const docs = await Model.find({ userId: req.user._id }).sort({ updatedAt: -1 });
      res.json(docs.map(formatDoc));
    } catch (error) {
      console.error(`Fetch ${docTypeLabel} list error:`, error.message);
      res.status(500).json({ message: `Failed to fetch ${docTypeLabel} list.` });
    }
  });

  // POST / — Create a new document
  router.post('/', async (req, res) => {
    try {
      const { title, templateId, data } = req.body;
      const doc = await Model.create({
        userId: req.user._id,
        title: title?.trim() || `Untitled ${docTypeLabel.toUpperCase()}`,
        templateId,
        data: data || {},
      });
      res.status(201).json(formatDoc(doc));
    } catch (error) {
      console.error(`Create ${docTypeLabel} error:`, error.message);
      res.status(500).json({ message: `Failed to save ${docTypeLabel}.` });
    }
  });

  // GET /:id — Get one document by ID
  router.get('/:id', async (req, res) => {
    try {
      const doc = await Model.findOne({ _id: req.params.id, userId: req.user._id });
      if (!doc) {
        return res.status(404).json({ message: `${docTypeLabel} not found.` });
      }
      res.json(formatDoc(doc));
    } catch (error) {
      res.status(400).json({ message: 'Invalid document ID.' });
    }
  });

  // PUT /:id — Update an existing document
  router.put('/:id', async (req, res) => {
    try {
      const { title, templateId, data } = req.body;
      const updated = await Model.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id },
        {
          ...(title !== undefined && { title: title.trim() }),
          ...(templateId !== undefined && { templateId }),
          ...(data !== undefined && { data }),
        },
        { new: true, runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: `${docTypeLabel} not found.` });
      }
      res.json(formatDoc(updated));
    } catch (error) {
      console.error(`Update ${docTypeLabel} error:`, error.message);
      res.status(400).json({ message: `Failed to update ${docTypeLabel}.` });
    }
  });

  // POST /:id/duplicate — Duplicate an existing document
  router.post('/:id/duplicate', async (req, res) => {
    try {
      const original = await Model.findOne({ _id: req.params.id, userId: req.user._id });
      if (!original) {
        return res.status(404).json({ message: `${docTypeLabel} not found.` });
      }

      const duplicate = await Model.create({
        userId: req.user._id,
        title: `${original.title} (Copy)`,
        templateId: original.templateId,
        data: original.data,
      });

      res.status(201).json(formatDoc(duplicate));
    } catch (error) {
      console.error(`Duplicate ${docTypeLabel} error:`, error.message);
      res.status(400).json({ message: `Failed to duplicate ${docTypeLabel}.` });
    }
  });

  // DELETE /:id — Delete a document
  router.delete('/:id', async (req, res) => {
    try {
      const deleted = await Model.findOneAndDelete({
        _id: req.params.id,
        userId: req.user._id,
      });

      if (!deleted) {
        return res.status(404).json({ message: `${docTypeLabel} not found.` });
      }
      res.json({ message: `${docTypeLabel} deleted successfully.`, id: req.params.id });
    } catch (error) {
      res.status(400).json({ message: `Failed to delete ${docTypeLabel}.` });
    }
  });

  return router;
}
