# DocuMind AI — GitHub Copilot Instructions

## 1. Project Overview

DocuMind AI is an AI-powered document intelligence platform.

Users can:

- Register and log in securely.
- Upload and manage PDF documents.
- Extract and process document content.
- Generate AI-powered document summaries.
- Ask questions about uploaded documents.
- Receive answers grounded in document content with page references.

The goal is to build a production-minded, full-stack portfolio project demonstrating Angular, Node.js, PostgreSQL, and AI/RAG capabilities.

## 2. Technology Stack

### Frontend

- Angular 22
- TypeScript
- SCSS
- RxJS
- Angular Signals
- Reactive Forms

### Backend

- Node.js
- Express
- TypeScript
- JWT authentication
- Zod validation
- bcrypt password hashing

### Database

- PostgreSQL
- Prisma ORM 7
- Prisma PostgreSQL adapter (`@prisma/adapter-pg`)

### Workspace

- Nx monorepo
- npm
- Node.js 22

### Planned AI stack

- LLM API integration
- Embeddings
- Vector search
- Retrieval-Augmented Generation (RAG)
- PDF text extraction

Do not introduce additional technologies without explaining why they are needed.

## 3. Workspace Structure

```text
documind-ai/
├── apps/
│   ├── web/                 # Angular application
│   ├── web-e2e/             # Frontend E2E tests
│   ├── api/                 # Express backend
│   │   └── src/
│   │       ├── auth/
│   │       ├── middleware/
│   │       ├── prisma/
│   │       ├── types/
│   │       └── main.ts
│   └── api-e2e/
├── shared/                  # Nx shared-ui library, imported as @org/shared-ui
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── .github/
│   └── copilot-instructions.md
├── .env
├── package.json
└── nx.json
```

Preserve the existing Nx workspace structure. Do not recreate the workspace or replace its configuration unnecessarily.

## 4. Existing Development Environment

- Angular development server: `http://localhost:4200`
- Express development server: `http://localhost:3000`
- API prefix: `/api`
- PostgreSQL database: `documind_ai`
- Prisma schema: `prisma/schema.prisma`

Useful commands:

```bash
npx nx serve web
npx nx serve api
npx nx build web
npx nx build api
npx prisma migrate dev
npx prisma generate
```

Prisma configuration is in `prisma7.config.ts`. Respect the existing Prisma 7 configuration.

## 5. Current Implementation Status

### Completed

**Workspace**

- Nx monorepo created.
- Angular application generated.
- Express application generated.
- Both development servers tested successfully.

**Database**

- PostgreSQL installed and configured.
- `documind_ai` database created.
- Prisma 7 configured.
- Initial User migration completed.
- Prisma Client generated.
- Express-to-Prisma-to-PostgreSQL connection tested successfully.

**Authentication backend**

- User registration endpoint implemented.
- Password hashing with bcrypt.
- Zod request validation.
- Login endpoint implemented.
- JWT access-token generation.
- JWT authentication middleware.
- Express Request type extended to support `req.user`.
- Protected profile endpoint implemented.

### Existing API endpoints

| Method | Endpoint             | Purpose                          |
| ------ | -------------------- | -------------------------------- |
| POST   | `/api/auth/register` | Register user                    |
| POST   | `/api/auth/login`    | Authenticate user                |
| GET    | `/api/auth/profile`  | Get authenticated user's profile |
| GET    | `/api/db-check`      | Test database connectivity       |

### Authentication verification

The following have been tested:

- Successful registration.
- Duplicate email handling.
- Successful login.
- Invalid credentials handling.
- Missing JWT handling.
- Invalid JWT handling.
- Protected profile access with a valid JWT.

### Pending

- Refresh-token implementation.
- Persistent session management in PostgreSQL.
- HttpOnly refresh-token cookie.
- Angular authentication integration.
- Login and registration UI.
- Logout functionality.
- Document upload and management.
- PDF extraction.
- AI summaries and RAG-based Q&A.

## 6. Authentication Architecture Decisions

Preserve these decisions:

1. Passwords must never be stored in plain text.
2. Use bcrypt for password hashing.
3. Access tokens are JWTs with a short lifetime (currently 15 minutes).
4. Store access tokens in Angular memory rather than localStorage.
5. Refresh tokens should be stored in HttpOnly cookies.
6. Store only hashed refresh tokens in PostgreSQL.
7. Implement refresh-token rotation and session revocation.
8. Never return password hashes or refresh-token secrets in API responses.

Do not change the authentication architecture without explaining the security and implementation implications.

## 7. Backend Coding Guidelines

Use a modular structure:

```text
apps/api/src/
├── auth/
│   ├── auth.routes.ts
│   ├── auth.service.ts
│   └── auth.schema.ts
├── middleware/
├── prisma/
├── types/
└── main.ts
```

Guidelines:

- Keep route handlers focused on HTTP concerns.
- Keep business logic in services.
- Validate incoming request data using Zod.
- Use Prisma for database operations.
- Use async/await.
- Handle errors consistently.
- Never expose internal errors, passwords, hashes, or secrets to clients.
- Use TypeScript types instead of `any` wherever practical.

## 8. Frontend Coding Guidelines

Use Angular best practices:

- Standalone components.
- Feature-oriented organization.
- Angular Signals for suitable local state.
- RxJS for asynchronous streams.
- Reactive Forms for complex forms.
- Services for API communication.
- HTTP interceptors for authentication headers and centralized handling.
- Lazy loading for feature routes.
- Reusable components for common UI elements.
- Reuse the Nx `shared-ui` library (`@org/shared-ui`) for cross-app UI when
  appropriate; keep app-specific shared services under the web application.
- Use the existing `@openng/ngx-toastr` integration through the shared
  `ToasterService` for notifications; do not add another notification library.

Keep components focused. Avoid putting API logic and business logic directly into components.

Use the existing Angular version and project configuration.

## 9. Product Scope

Initial navigation:

- Dashboard
- Documents
- AI Assistant
- Profile / Logout

Initial MVP:

1. Authentication.
2. Document upload and management.
3. PDF text extraction.
4. Document summaries.
5. RAG-based question answering with page references.

Do not add unnecessary dashboard analytics, subscriptions, billing, or empty feature pages to the MVP.

## 10. Development Workflow

Follow this workflow:

1. Understand the existing implementation before modifying files.
2. Explain the proposed approach.
3. Make small, focused changes.
4. Reuse existing code and dependencies.
5. Build or test after meaningful changes.
6. Report modified files and test results.
7. Avoid unrelated refactoring.
8. Never overwrite working configuration without a clear reason.

Do not implement multiple large features in one step.

## 11. Important Instructions

- Do not recreate the Nx workspace.
- Do not replace Prisma 7 with Prisma 6 or 8.
- Do not change the existing database configuration unnecessarily.
- Do not expose `.env` contents.
- Never hardcode secrets.
- Do not silently introduce new packages.
- Preserve existing working authentication endpoints.
- Check existing code before generating duplicate files.
- Explain significant architectural decisions.

The project is actively being developed. Treat the current implementation as the source of truth and build incrementally.
