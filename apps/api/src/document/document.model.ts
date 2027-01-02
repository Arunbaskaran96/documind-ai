import type { DocumentModel } from '../generated/prisma/models/Document';

export { DocumentStatus } from '../generated/prisma/enums';

export type UploadedDocumentMetadata = Pick<
  DocumentModel,
  'id' | 'name' | 'status' | 'createdAt' | 'updatedAt'
>;

export interface DocumentUploadResponse {
  message: string;
  document: UploadedDocumentMetadata;
}
