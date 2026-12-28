# DocuMind AI — API Specification

## 1. API Overview

- Backend: Express + Node.js + TypeScript
- API style: REST
- Base URL (development): `http://localhost:3000/api`
- Request format: JSON unless otherwise specified.
- Response format: JSON.

All protected endpoints require authentication.

## 2. Authentication

### POST /auth/register

Creates a new user account.

Request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "StrongPassword123"
}
```

Success: `201 Created`

```json
{
  "message": "Account created successfully",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-12-27T10:00:00.000Z"
  }
}
```

Possible errors:

- `400` — Validation error.
- `409` — Email already exists.
- `500` — Internal server error.

### POST /auth/login

Authenticates an existing user.

Request:

```json
{
  "email": "john@example.com",
  "password": "StrongPassword123"
}
```

Success: `200 OK`

```json
{
  "message": "Login successful",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-12-27T10:00:00.000Z"
  },
  "token": "<access-token>"
}
```

Possible errors:

- `400` — Validation error.
- `401` — Invalid credentials.
- `500` — Internal server error.

The current implementation returns the access token in the response body. The future refresh-token implementation must use a secure HttpOnly cookie.

### GET /auth/profile

Returns the authenticated user's profile.

Authentication: Required.

Header:

```http
Authorization: Bearer <access-token>
```

Success: `200 OK`

```json
{
  "message": "Profile retrieved successfully",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-12-27T10:00:00.000Z"
  }
}
```

Possible errors:

- `401` — Missing, invalid, or expired access token.
- `404` — User not found.
- `500` — Internal server error.

## 3. Database Health Check

### GET /db-check

Checks database connectivity.

Success: `200 OK`

```json
{
  "message": "Database connection successful!"
}
```

## 4. Planned Authentication Endpoints

These endpoints are not implemented yet.

| Method | Endpoint           | Purpose                  |
| ------ | ------------------ | ------------------------ |
| POST   | `/auth/refresh`    | Refresh access token     |
| POST   | `/auth/logout`     | Revoke current session   |
| POST   | `/auth/logout-all` | Revoke all user sessions |

Refresh-token handling:

- Refresh token must be provided through an HttpOnly cookie.
- Backend validates its hash against the session record.
- Backend rotates refresh tokens.
- Logout revokes the relevant session and clears the cookie.

## 5. Planned Document Endpoints

| Method | Endpoint                   | Purpose               |
| ------ | -------------------------- | --------------------- |
| POST   | `/documents`               | Upload PDF            |
| GET    | `/documents`               | List user's documents |
| GET    | `/documents/:id`           | Get document details  |
| DELETE | `/documents/:id`           | Delete document       |
| GET    | `/documents/:id/download`  | Download document     |
| POST   | `/documents/:id/reprocess` | Reprocess document    |

All document endpoints require authentication.

Document ownership must be verified for every operation.

## 6. Planned AI Endpoints

| Method | Endpoint                      | Purpose                       |
| ------ | ----------------------------- | ----------------------------- |
| POST   | `/ai/documents/:id/summarize` | Generate document summary     |
| POST   | `/ai/chat`                    | Ask questions about documents |
| GET    | `/ai/conversations`           | List conversations            |
| GET    | `/ai/conversations/:id`       | Get conversation history      |
| DELETE | `/ai/conversations/:id`       | Delete conversation           |

All AI endpoints require authentication.

AI responses should include source references where applicable.

Example planned AI response:

```json
{
  "answer": "The agreement specifies...",
  "sources": [
    {
      "documentId": "document-uuid",
      "documentName": "agreement.pdf",
      "pageNumber": 4
    }
  ]
}
```

## 7. Error Response Convention

Use consistent error response structures.

Example:

```json
{
  "message": "Invalid request",
  "errors": [
    {
      "field": "email",
      "message": "Please enter a valid email address"
    }
  ]
}
```

Do not expose:

- Database error details.
- Password hashes.
- JWT secrets.
- Refresh tokens.
- Internal stack traces.

## 8. API Development Guidelines

1. Keep routes organized by feature.
2. Validate incoming data using Zod.
3. Keep business logic in services.
4. Use appropriate HTTP status codes.
5. Authenticate protected routes.
6. Verify resource ownership.
7. Use pagination for document and conversation lists.
8. Handle unexpected errors consistently.
9. Document new endpoints.
10. Preserve backward compatibility where practical.

## 9. Implementation Status

| API group             | Status  |
| --------------------- | ------- |
| Registration          | Working |
| Login                 | Working |
| Profile               | Working |
| Database health check | Working |
| Refresh/logout        | Planned |
| Documents             | Planned |
| AI                    | Planned |
