# DocuMind AI

**AI-Powered Document Intelligence Platform**

DocuMind AI is a full-stack application that helps users understand and interact with their PDF documents using Artificial Intelligence.

Upload documents, generate summaries, and ask questions about document contents with AI-generated answers supported by page references.

## Features

### Authentication

- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Refresh-token-based session management (planned).

### Document Management

- PDF upload and management.
- Private document storage.
- PDF text extraction.
- Document search and organization.

### AI Document Intelligence

- AI-powered document summaries.
- Natural-language document Q&A.
- Retrieval-Augmented Generation (RAG).
- Context-based answers with page references.

## Technology Stack

| Layer          | Technology            |
| -------------- | --------------------- |
| Frontend       | Angular 22            |
| Language       | TypeScript            |
| Styling        | SCSS                  |
| Notifications  | `@openng/ngx-toastr`  |
| Shared UI      | Nx `shared-ui` library (`@org/shared-ui`) |
| Backend        | Node.js, Express      |
| Database       | PostgreSQL            |
| ORM            | Prisma 7              |
| Validation     | Zod                   |
| Authentication | JWT, bcrypt           |
| Workspace      | Nx Monorepo           |
| AI             | LLMs, Embeddings, RAG |

## Project Structure

```text
documind-ai/
├── apps/
│   ├── web/                 # Angular frontend
│   ├── web-e2e/             # Frontend E2E tests
│   ├── api/                 # Express backend
│   └── api-e2e/             # Backend E2E tests
├── shared/                  # Nx shared-ui library
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_SPECIFICATION.md
│   └── DEVELOPMENT_ROADMAP.md
├── .github/
│   └── skills/
│       └── copilot-instructions.md
└── README.md
```

## Prerequisites

- Node.js 22
- npm
- PostgreSQL
- Git

## Local Development Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd documind-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create or update `.env` in the project root.

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/documind_ai?schema=public"
JWT_ACCESS_SECRET="your-secure-secret"
```

Never commit `.env` or expose secrets in source control.

### 4. Run database migrations

```bash
npx prisma migrate dev
npx prisma generate
```

### 5. Start the Angular application

```bash
npx nx serve web
```

Frontend:

`http://localhost:4200`

### 6. Start the Express API

In another terminal:

```bash
npx nx serve api
```

Backend:

`http://localhost:3000`

API base URL:

`http://localhost:3000/api`

## Current Development Status

| Area                     | Status      |
| ------------------------ | ----------- |
| Nx workspace             | Completed   |
| Angular application      | Created     |
| Express application      | Created     |
| PostgreSQL integration   | Working     |
| Prisma setup             | Completed   |
| User registration        | Working     |
| Login                    | Working     |
| JWT middleware           | Working     |
| Protected profile API    | Working     |
| Refresh-token management | In progress |
| Angular authentication   | Pending     |
| Document management      | Pending     |
| PDF extraction           | Pending     |
| AI integration           | Pending     |
| RAG pipeline             | Pending     |

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [API Specification](docs/API_SPECIFICATION.md)
- [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [GitHub Copilot Instructions](.github/skills/copilot-instructions.md)

## Development Philosophy

DocuMind AI is being developed incrementally with an emphasis on:

- Scalable architecture.
- Secure authentication.
- Maintainable Angular code.
- Clean backend design.
- Reliable document processing.
- Grounded AI responses.
- Testing and production readiness.
