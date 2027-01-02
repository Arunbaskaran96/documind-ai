import { unlink } from 'node:fs/promises';
import * as path from 'node:path';
import multer from 'multer';

export const documentUpload = multer({
  storage: multer.memoryStorage(),

  fileFilter: (_request, file, callback) => {
    const hasPdfExtension =
      path.extname(file.originalname).toLowerCase() === '.pdf';

    const hasPdfMimeType = file.mimetype === 'application/pdf';

    if (!hasPdfExtension || !hasPdfMimeType) {
      callback(new Error('Only PDF files are allowed.'));
      return;
    }

    callback(null, true);
  },

  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
});

export function validatePdfSignature(buffer: Buffer): void {
  const signature = buffer.subarray(0, 5).toString('ascii');

  if (signature !== '%PDF-') {
    throw new Error('Invalid PDF file signature.');
  }
}

export async function deleteUploadedFile(filePath: string): Promise<void> {
  try {
    await unlink(filePath);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return;
    }

    throw error;
  }
}
