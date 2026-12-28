# DocuMind AI — Database Schema

## 1. Database Overview

- Database: PostgreSQL
- ORM: Prisma 7
- Database name: `documind_ai`
- Prisma schema: `prisma/schema.prisma`

The database stores user accounts, authentication sessions, document metadata, extracted document content, and AI conversation data.

## 2. Existing Models

### User

Represents a registered application user.

| Field        | Type     | Constraints           |
| ------------ | -------- | --------------------- |
| id           | String   | Primary key, UUID     |
| name         | String   | Required              |
| email        | String   | Required, unique      |
| passwordHash | String   | Required              |
| createdAt    | DateTime | Default now           |
| updatedAt    | DateTime | Updated automatically |

Current Prisma model:

```prisma
model User {
  id           String   @id @default(uuid())
  name         String
  email        String   @unique
  passwordHash String
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}
```

## 3. Planned Models

These models are architectural plans, not yet implemented. Finalize their fields and relationships before creating migrations.

### Session

Stores authentication sessions.

Expected fields:

- id
- userId
- refreshTokenHash
- expiresAt
- createdAt
- revokedAt (optional)

Relationship:

- One User can have multiple Sessions.
- Deleting a User should delete their Sessions.

### Document

Stores uploaded PDF metadata.

Expected fields:

- id
- userId
- filename
- originalFilename
- mimeType
- fileSize
- storageKey
- status
- createdAt
- updatedAt

Relationship:

- One User can own multiple Documents.
- A Document belongs to one User.

Suggested processing statuses:

- UPLOADED
- PROCESSING
- COMPLETED
- FAILED

### DocumentChunk

Stores extracted and chunked document content.

Expected fields:

- id
- documentId
- content
- chunkIndex
- pageNumber
- createdAt

Relationship:

- One Document can contain multiple DocumentChunks.

Each chunk should retain its source page number for AI citations.

### Conversation

Stores AI conversation metadata.

Expected fields:

- id
- userId
- title
- createdAt
- updatedAt

Relationship:

- One User can have multiple Conversations.

### Message

Stores messages within an AI conversation.

Expected fields:

- id
- conversationId
- role
- content
- createdAt

Relationship:

- One Conversation can contain multiple Messages.

Suggested roles:

- USER
- ASSISTANT

## 4. Planned Relationships

```text
User
 ├── Session[]
 ├── Document[]
 └── Conversation[]

Document
 └── DocumentChunk[]

Conversation
 └── Message[]
```

## 5. Database Design Rules

1. Use UUID primary keys for application entities.
2. Use foreign keys for relationships.
3. Define appropriate unique constraints.
4. Add indexes for frequently queried fields.
5. Use cascade deletion only where the ownership relationship requires it.
6. Use DateTime fields for creation, modification, and expiry.
7. Never store plain-text passwords or refresh tokens.
8. Store document file contents in private object storage, not directly in PostgreSQL.
9. Store file storage keys and metadata in PostgreSQL.
10. Preserve page numbers when extracting and chunking PDFs.

## 6. Vector Storage

The RAG implementation will require vector similarity search.

Evaluate PostgreSQL with the pgvector extension before selecting a separate vector database.

Vector storage should support:

- Embedding vectors.
- Similarity search.
- Document ownership filtering.
- Document and page references.

Do not introduce a separate vector database without evaluating whether PostgreSQL and pgvector meet the project's needs.

## 7. Migration Guidelines

- Use Prisma migrations for schema changes.
- Do not manually modify the database to bypass Prisma migrations.
- Generate Prisma Client after schema changes.
- Review generated migration SQL for destructive operations.
- Never delete existing migration history to resolve migration errors.
- Preserve existing user data.

Useful commands:

```bash
npx prisma migrate dev --name migration_name
npx prisma generate
npx prisma migrate status
```

## 8. Current Implementation Status

| Model         | Status      |
| ------------- | ----------- |
| User          | Implemented |
| Session       | Planned     |
| Document      | Planned     |
| DocumentChunk | Planned     |
| Conversation  | Planned     |
| Message       | Planned     |
