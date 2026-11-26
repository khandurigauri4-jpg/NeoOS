# NeoOS Backend API (Core implementation)

This ZIP preserves the original frontend files and adds the backend API.

## Included API features
- Local MongoDB connection using Mongoose
- Signup and login with bcrypt password hashing + JWT
- Authenticated user profile get/update
- Notes CRUD, pinning via field, soft-delete trash and restore
- User settings persistence (JSON object)
- File upload (20 MB limit), list, download, rename, soft-delete, permanent purge
- Search across user's notes and file names
- Central 404/error handling and CORS

**Important:** Backend APIs are implemented, but the original frontend UI is not yet wired to call them. Frontend appearance is unchanged.

## Setup
1. Install MongoDB Community Server and start the local MongoDB service.
2. In this `backend` folder run:
   `cp .env.example .env`
3. Edit `.env`, set a long random `JWT_SECRET`, and keep:
   `MONGO_URI=mongodb://127.0.0.1:27017/neoos`
   `PORT=5001`
4. Run:
   `npm install`
   `npm run dev`

Health endpoint: `http://localhost:5001/api/health`

## Authentication
Send the token returned by signup/login in:
`Authorization: Bearer <token>`

## Endpoints
### Public
- `GET /api/health`
- `POST /api/auth/signup` JSON `{name,email,password}`
- `POST /api/auth/login` JSON `{email,password}`

### Authenticated
- `GET /api/auth/me`
- `GET/PUT /api/profile`
- `GET/POST /api/notes`
- `PUT/DELETE /api/notes/:id`
- `GET /api/notes/trash`
- `PATCH /api/notes/:id/restore`
- `GET/PUT /api/settings`
- `GET /api/files`
- `POST /api/files/upload` multipart field `file`
- `GET /api/files/:id/download`
- `PATCH /api/files/:id/rename` JSON `{name}`
- `DELETE /api/files/:id` (soft delete)
- `DELETE /api/files/:id/purge` (permanent removal)
- `GET /api/search?q=...`

For all authenticated requests include `Authorization: Bearer <token>`.

## Frontend integration
The frontend currently uses its existing browser storage and is not automatically connected to these APIs yet. Wire the existing login/signup and app modules to these endpoints in a separate integration phase; the visual UI should remain the same.
