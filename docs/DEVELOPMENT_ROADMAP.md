# DocuMind AI — Development Roadmap

## 1. Project Objective

Build a full-stack AI-powered document intelligence platform using Angular, Express, PostgreSQL, Prisma, and LLM technologies.

The application should allow users to upload PDF documents, understand their contents, generate summaries, and ask questions with source references.

Development should prioritize a working end-to-end product over implementing many incomplete features.

## 2. Development Principles

- Implement one feature at a time.
- Follow the architecture documented in [ARCHITECTURE.md](ARCHITECTURE.md).
- Follow the API contracts in [API_SPECIFICATION.md](API_SPECIFICATION.md).
- Follow the database conventions in [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md).
- Use reusable Angular components.
- Keep backend business logic in services.
- Add validation and error handling.
- Test each feature before moving to the next.
- Avoid unnecessary dependencies and abstractions.

## 3. Phase 1 — Authentication and Application Foundation

### Backend

- [x] Nx workspace.
- [x] Angular application.
- [x] Express application.
- [x] PostgreSQL configuration.
- [x] Prisma configuration.
- [x] User model and initial migration.
- [x] User registration API.
- [x] Login API.
- [x] JWT access-token generation.
- [x] JWT authentication middleware.
- [x] Protected profile API.
- [ ] Session model.
- [ ] Refresh-token generation and hashing.
- [ ] Refresh-token persistence.
- [ ] HttpOnly cookie handling.
- [ ] Refresh-token rotation.
- [ ] Logout and session revocation.
- [ ] Centralized error handling.

### Frontend

- [ ] Application layout.
- [ ] Login page.
- [ ] Registration page.
- [ ] Authentication service.
- [ ] Access-token management in memory.
- [ ] HTTP authentication interceptor.
- [ ] Authentication guards.
- [ ] Refresh-token initialization.
- [ ] Logout functionality.
- [ ] Profile page.

### Completion criteria

- A user can register and log in.
- Protected pages require authentication.
- Browser refresh restores authentication through the refresh-token flow.
- Logout invalidates the current session.
- Authentication errors are handled correctly.

## 4. Phase 2 — Document Management

### Backend

- [ ] Document Prisma model.
- [ ] Private file storage integration.
- [ ] PDF upload endpoint.
- [ ] File type and size validation.
- [ ] Document listing API.
- [ ] Document details API.
- [ ] Document deletion API.
- [ ] Document ownership validation.
- [ ] PDF text extraction.
- [ ] Processing status management.

### Frontend

- [ ] Documents page.
- [ ] Drag-and-drop PDF upload.
- [ ] Upload progress indicator.
- [ ] Document listing.
- [ ] Document search.
- [ ] Document details page.
- [ ] PDF viewer.
- [ ] Document deletion confirmation.
- [ ] Processing status display.

### Completion criteria

- Users can upload PDFs.
- Uploaded files are stored privately.
- Users can see and manage their documents.
- Users cannot access another user's documents.
- Text can be extracted from uploaded PDFs.

## 5. Phase 3 — AI Document Intelligence

### Backend

- [ ] Select an LLM provider.
- [ ] Implement embedding generation.
- [ ] Design document chunking strategy.
- [ ] Evaluate PostgreSQL with pgvector.
- [ ] Store document embeddings.
- [ ] Implement vector similarity search.
- [ ] Implement RAG pipeline.
- [ ] Generate document summaries.
- [ ] Return source document and page references.
- [ ] Add AI error handling and usage limits.

### Frontend

- [ ] AI Assistant page.
- [ ] Chat interface.
- [ ] Document selection.
- [ ] Question input.
- [ ] AI response rendering.
- [ ] Source references.
- [ ] Loading and error states.
- [ ] Summary display.

### Completion criteria

- Users can request summaries of their documents.
- Users can ask questions about selected documents.
- Answers are grounded in retrieved document content.
- Answers include page references.
- Insufficient document context is handled honestly.

## 6. Phase 4 — Dashboard and Product Polish

- [ ] Dashboard welcome section.
- [ ] Total document count.
- [ ] Recent documents.
- [ ] Quick actions.
- [ ] Responsive layouts.
- [ ] Consistent loading states.
- [ ] Empty states.
- [ ] Error messages.
- [ ] Accessibility improvements.
- [ ] Unit tests.
- [ ] End-to-end tests.
- [ ] Deployment.

## 7. Initial Application Navigation

Keep the initial navigation simple:

1. Dashboard
2. Documents
3. AI Assistant
4. Profile
5. Logout

Avoid adding analytics, subscriptions, billing, support pages, or other unnecessary sections to the initial MVP.

## 8. Suggested Implementation Order

1. Complete backend authentication and refresh sessions.
2. Implement Angular authentication.
3. Complete application layout and navigation.
4. Implement document upload and management.
5. Implement PDF extraction.
6. Implement embeddings and vector search.
7. Implement RAG question answering.
8. Implement AI summaries.
9. Complete dashboard and responsive polish.
10. Test and deploy the application.

## 9. Definition of Done

A feature is considered complete when:

- Implementation follows the agreed architecture.
- Validation is implemented.
- Errors are handled.
- Security requirements are satisfied.
- Relevant tests pass.
- Frontend and backend integration works.
- No existing functionality is broken.
- Documentation is updated when necessary.

## 10. Instructions for GitHub Copilot

Before implementing a task:

1. Inspect the existing code.
2. Identify reusable components and services.
3. Explain the implementation plan.
4. Identify files that need modification.
5. Implement in small steps.
6. Run appropriate builds and tests.
7. Report completed work and remaining issues.

Do not implement the entire roadmap in one operation.

Always work on the next unfinished task and wait for developer confirmation before moving to the next major feature.
