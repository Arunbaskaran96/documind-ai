# DocuMind AI — System Architecture

## 1. Architecture Overview

DocuMind AI follows a modular full-stack architecture using an Nx monorepo.

The system consists of:

- Angular frontend
- Express REST API
- PostgreSQL database
- Prisma ORM
- Private document storage
- AI processing and RAG pipeline

## 2. High-Level Architecture

```text
┌──────────────────────────────┐
│       Angular Frontend       │
│                              │
│  Authentication              │
│  Dashboard                   │
│  Document Management         │
│  AI Assistant                │
└──────────────┬───────────────┘
               │ HTTP / REST
               ▼
┌──────────────────────────────┐
│        Express API           │
│                              │
│  Authentication Module       │
│  Document Module             │
│  Upload Module               │
│  AI Module                   │
│  Middleware                  │
└───────┬──────────────┬───────┘
        │              │
        ▼              ▼
┌──────────────┐  ┌──────────────────┐
│ PostgreSQL   │  │ Private Storage  │
│              │  │                  │
│ Users        │  │ Uploaded PDFs    │
│ Sessions     │  │ Original Files   │
│ Documents    │  └──────────────────┘
│ Metadata     │
└──────────────┘

               │
               ▼
┌──────────────────────────────┐
│       AI Processing          │
│                              │
│  PDF Text Extraction         │
│  Chunking                    │
│  Embeddings                  │
│  Vector Search               │
│  LLM Response Generation     │
└──────────────────────────────┘
```

This represents the intended architecture. Some modules are still planned and will be implemented incrementally.

## 3. Frontend Architecture

Technology: Angular 22, TypeScript, SCSS.

Notifications use `@openng/ngx-toastr`. The provider is registered globally with
top-right positioning, a 3-second default duration, a close button, and duplicate
prevention. Toast styles are included in the global stylesheet, and application
code should use the shared `ToasterService` for success, warning, error, and info
messages.

The Nx `shared-ui` library is rooted at `shared/` and exposed as `@org/shared-ui`.
Its public exports are defined in `shared/src/index.ts`. This workspace library
is separate from app-local shared code under `apps/web/src/app/shared/`, such as
the `ToasterService`.

Responsibilities:

- User interface and navigation.
- Authentication and session handling.
- Document upload and management.
- PDF viewing.
- AI conversation interface.
- Displaying AI-generated summaries and answers.

Proposed feature organization:

```text
apps/web/src/app/
├── core/
│   ├── auth/
│   ├── guards/
│   ├── interceptors/
│   └── services/
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── documents/
│   ├── ai-assistant/
│   └── profile/
├── shared/
│   ├── components/
│   ├── directives/
│   └── pipes/
└── app.routes.ts
```

The `shared-ui` library is currently a scaffolded reusable UI library and is not
yet imported by the web application.

Guidelines:

- Use standalone components.
- Use lazy-loaded feature routes.
- Use Reactive Forms for authentication and complex forms.
- Use Signals for appropriate application state.
- Use RxJS for asynchronous streams.
- Keep API communication inside services.
- Use HTTP interceptors for authentication.
- Reuse common UI components.

## 4. Backend Architecture

Technology: Express, Node.js, TypeScript.

Responsibilities:

- Authentication and authorization.
- Request validation.
- Document management.
- File upload handling.
- PDF processing coordination.
- AI integration.
- Database communication.

Proposed organization:

```text
apps/api/src/
├── auth/
├── documents/
├── uploads/
├── ai/
├── middleware/
├── prisma/
├── shared/
├── types/
└── main.ts
```

Backend design principles:

- Routes handle HTTP requests and responses.
- Services contain business logic.
- Zod validates incoming requests.
- Prisma manages database access.
- Middleware handles authentication and common request processing.
- Centralized error handling should be used.

## 5. Database Architecture

Database: PostgreSQL.

ORM: Prisma 7.

Initial and planned entities:

| Entity        | Responsibility                  |
| ------------- | ------------------------------- |
| User          | User accounts                   |
| Session       | Refresh-token sessions          |
| Document      | Uploaded document metadata      |
| DocumentChunk | Extracted text chunks           |
| Conversation  | AI conversation metadata        |
| Message       | User questions and AI responses |

The database schema will evolve as features are implemented.

## 6. Authentication Flow

### Registration

1. Angular submits registration details.
2. Express validates input using Zod.
3. Password is hashed using bcrypt.
4. User is created in PostgreSQL through Prisma.
5. API returns safe user information.

### Login

1. Angular submits email and password.
2. Express validates the request.
3. Backend retrieves the user.
4. bcrypt verifies the password.
5. Backend generates a short-lived JWT access token.
6. Angular keeps the access token in memory.

### Refresh Token

Planned flow:

1. Backend generates a cryptographically random refresh token.
2. Only its hash is stored in PostgreSQL.
3. Raw token is sent through an HttpOnly cookie.
4. Angular requests a new access token when needed.
5. Backend validates and rotates the refresh token.
6. Logout revokes the session.

## 7. Document Processing Architecture

Planned processing pipeline:

```text
PDF Upload
    ↓
Backend Validation
    ↓
Private File Storage
    ↓
PDF Text Extraction
    ↓
Text Cleaning
    ↓
Text Chunking
    ↓
Embedding Generation
    ↓
Vector Storage
    ↓
Document Ready
```

The original PDF should be stored privately. Document metadata and processing status should be stored in PostgreSQL.

## 8. RAG Architecture

Retrieval-Augmented Generation allows the AI assistant to answer questions using the user's uploaded documents.

Question-answering pipeline:

```text
User Question
     ↓
Generate Query Embedding
     ↓
Vector Similarity Search
     ↓
Retrieve Relevant Chunks
     ↓
Build Context
     ↓
Send Context + Question to LLM
     ↓
Generate Answer
     ↓
Return Answer + Page References
```

Important requirements:

- Retrieve only documents the authenticated user is authorized to access.
- Ground answers in retrieved document content.
- Include source document and page references.
- Clearly indicate when the documents do not contain enough information.
- Never expose another user's document content.

## 9. Security Principles

- Hash passwords.
- Use short-lived access tokens.
- Protect API routes using authentication middleware.
- Store refresh tokens in HttpOnly cookies.
- Store only hashed refresh tokens in the database.
- Validate user input.
- Restrict file types and upload sizes.
- Keep uploaded files private.
- Enforce document ownership checks.
- Store secrets in environment variables.
- Configure CORS and CSRF protections appropriately.

## 10. Development Principles

- Build features incrementally.
- Keep frontend and backend responsibilities separate.
- Prefer reusable and maintainable components.
- Avoid unnecessary dependencies.
- Test important business logic.
- Preserve working functionality when adding new features.
- Document significant architectural changes.

## 11. Implementation Status

| Module                 | Status    |
| ---------------------- | --------- |
| Nx workspace           | Completed |
| Angular application    | Created   |
| Express application    | Created   |
| PostgreSQL connection  | Working   |
| Prisma configuration   | Completed |
| Registration API       | Working   |
| Login API              | Working   |
| JWT middleware         | Working   |
| Protected profile API  | Working   |
| Refresh-token sessions | Pending   |
| Angular authentication | Pending   |
| Document management    | Pending   |
| PDF extraction         | Pending   |
| AI/RAG pipeline        | Planned   |
