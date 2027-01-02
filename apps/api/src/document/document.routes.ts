import { Router } from 'express';
import { documentUpload, validatePdfSignature } from './document.upload';
import {
  deleteDocumentById,
  getDocumentById,
  getDocumentDownloadUrl,
  getDocuments,
  uploadDocument,
} from './document.service';
import { AppError } from '../app/app-error';
import { getDocumentSchema } from './document.schema';

const router = Router();

router.post(
  '/upload',
  documentUpload.single('file'),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'PDF file is required.' });
      }

      try {
        validatePdfSignature(req.file.buffer);
      } catch {
        throw new AppError('Invalid PDF file.', 400);
      }

      const result = await uploadDocument({
        userId: req.user!.id,
        file: req.file,
      });

      return res.status(201).json({
        message: 'Document uploaded successfully',
        result,
      });
    } catch (error) {
      return next(error);
    }
  },
);

router.get('/', async (req, res, next) => {
  try {
    const result = getDocumentSchema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: result.error.flatten(),
      });
    }

    const documentsData = await getDocuments(req.user!.id, {
      limit: result.data.limit,
      page: result.data.page,
    });

    res.status(200).json({
      message: 'Documents fetched successfully',
      data: documentsData,
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/:id/download', async (req, res, next) => {
  try {
    const url = await getDocumentDownloadUrl(req.user!.id, req.params.id);
    return res.status(200).json({
      message: 'Document download URL generated successfully.',
      url,
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const document = await getDocumentById(req.user!.id, req.params.id);
    return res.status(200).json({
      message: 'Document fetched successfully.',
      document,
    });
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await deleteDocumentById(req.user!.id, req.params.id);
    return res.status(200).json({
      message: 'Document deleted successfully.',
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
