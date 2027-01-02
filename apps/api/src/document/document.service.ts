import { randomUUID } from 'node:crypto';
import { AppError } from '../app/app-error';
import { prisma } from '../prisma/prisma.service';
import { supabase } from '../supabase/supabase.service';
import { DocumentStatus } from '../generated/prisma/enums';

interface UploadDocumentInput {
  userId: string;
  file: Express.Multer.File;
}

interface GetDocumentsOptions {
  page?: number;
  limit?: number;
}

export const uploadDocument = async ({ userId, file }: UploadDocumentInput) => {
  const storageKey = `${userId}/${randomUUID()}.pdf`;

  const { error: uploadError } = await supabase.storage
    .from('documents')
    .upload(storageKey, file.buffer, {
      contentType: 'application/pdf',
      upsert: false,
    });

  if (uploadError) {
    console.error('Supabase upload error:', uploadError.message);
    throw new AppError('Failed to upload document.', 500);
  }

  try {
    const document = await prisma.document.create({
      data: {
        name: file.originalname,
        storageKey,
        mimeType: file.mimetype,
        size: file.size,
        status: DocumentStatus.UPLOADED,
        userId,
      },
      select: {
        id: true,
        name: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      message: 'Document uploaded successfully.',
      document,
    };
  } catch (error) {
    const { error: cleanupError } = await supabase.storage
      .from('documents')
      .remove([storageKey]);

    if (cleanupError) {
      // Log cleanup failure without exposing sensitive information.
      console.error('Failed to clean up uploaded document.');
    }

    throw error;
  }
};

export const getDocuments = async (
  userId: string,
  options: GetDocumentsOptions,
) => {
  const page = options.page ?? 1;
  const limit = options.limit ?? 10;
  const offset = (page - 1) * limit;

  const [totalDocumentsCount, docs] = await Promise.all([
    prisma.document.count({
      where: { userId },
    }),

    prisma.document.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        name: true,
        size: true,
        status: true,
        storageKey: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip: offset,
      take: limit,
    }),
  ]);

  const total_pages = Math.ceil(totalDocumentsCount / limit);

  return { documents: docs, totalDocumentsCount, total_pages: total_pages };
};

export const getDocumentById = async (userId: string, documentId: string) => {
  const document = await prisma.document.findFirst({
    where: {
      id: documentId,
      userId,
    },
    select: {
      id: true,
      name: true,
      mimeType: true,
      size: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!document) {
    throw new AppError('Document not found.', 404);
  }

  return document;
};

export const deleteDocumentById = async (
  userId: string,
  documentId: string,
): Promise<void> => {
  const document = await prisma.document.findFirst({
    where: {
      id: documentId,
      userId,
    },
    select: {
      id: true,
      storageKey: true,
      mimeType: true,
    },
  });

  if (!document) {
    throw new AppError('Document not found.', 404);
  }

  const storage = supabase.storage.from('documents');
  const { data: file, error: downloadError } = await storage.download(
    document.storageKey,
  );

  if (downloadError || !file) {
    throw new AppError('Failed to access document storage.', 502);
  }

  const { error: removeError } = await storage.remove([document.storageKey]);

  if (removeError) {
    throw new AppError('Failed to delete document from storage.', 502);
  }

  const restoreFile = async (): Promise<void> => {
    const { error } = await storage.upload(document.storageKey, file, {
      contentType: document.mimeType,
      upsert: true,
    });

    if (error) {
      throw new AppError('Failed to restore document in storage.', 500);
    }
  };

  let deletionResult: { count: number };
  try {
    deletionResult = await prisma.document.deleteMany({
      where: {
        id: document.id,
        userId,
      },
    });
  } catch (error) {
    try {
      await restoreFile();
    } catch {
      throw new AppError(
        'Document deletion failed and file restoration could not be completed.',
        500,
      );
    }

    throw error;
  }

  if (deletionResult.count === 0) {
    try {
      await restoreFile();
    } catch {
      throw new AppError(
        'Document deletion failed and file restoration could not be completed.',
        500,
      );
    }

    throw new AppError('Document not found.', 404);
  }
};

export const getDocumentDownloadUrl = async (
  userId: string,
  documentId: string,
): Promise<string> => {
  const document = await prisma.document.findFirst({
    where: {
      id: documentId,
      userId,
    },
    select: {
      storageKey: true,
    },
  });

  if (!document) {
    throw new AppError('Document not found.', 404);
  }

  const { data, error } = await supabase.storage
    .from('documents')
    .createSignedUrl(document.storageKey, 60);

  if (error || !data?.signedUrl) {
    throw new AppError('Failed to generate document download URL.', 502);
  }

  return data.signedUrl;
};
