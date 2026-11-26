# NeoOS Backend

## Prerequisites
- Node.js 18+
- MongoDB Community Server running locally (default: `mongodb://127.0.0.1:27017`)

## Setup
1. In this folder, copy `.env.example` to `.env`.
2. Replace `JWT_SECRET` with a random string at least 32 characters long.
3. Run `npm install`.
4. Run `npm run dev` (or `npm start`).
5. Verify `http://127.0.0.1:5001/api/health`.

The API uses port 5001 by default. If it is already in use, a previous backend instance may already be running; do not launch a second copy. Uploaded files are stored locally in `uploads/` and metadata in MongoDB. The upload limit is 20 MB per file.

## API
- `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/PUT /api/profile`, `GET/PUT /api/settings`
- `GET/POST/PUT/DELETE /api/notes`, `GET /api/notes/trash`, `PATCH /api/notes/:id/restore`
- `GET/POST /api/files`, `GET /api/files/trash`, `POST /api/files/upload`, `GET /api/files/:id/download`, `PATCH /api/files/:id/rename`, `DELETE /api/files/:id`, `PATCH /api/files/:id/restore`, `DELETE /api/files/:id/purge`
- `GET /api/search?q=...`
- `GET /api/health`

All endpoints except health and auth signup/login require a Bearer token.
