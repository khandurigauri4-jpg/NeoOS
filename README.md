# NeoOS

NeoOS is a browser-based desktop environment prototype with a frontend built using HTML, CSS and vanilla JavaScript, plus a Node.js/Express REST backend and local MongoDB persistence.

## Features
- Landing, sign-in/sign-up, boot sequence and desktop UI
- Secure API-based signup/login (bcrypt password hashing, JWT sessions)
- MongoDB-backed notes, profile and preferences
- File upload/download/rename/soft-delete for authenticated users (20 MB upload limit)
- Simulated desktop apps: calculator, terminal, folder navigation, widgets
- Multi-user data scoping on backend routes

## Run locally
1. Start local MongoDB.
2. In `backend/`, copy `.env.example` to `.env`, replace `JWT_SECRET`, then run `npm install` and `npm run dev`.
3. Open the project root with VS Code Live Server (usually `http://127.0.0.1:5500`).
4. Open `login.html`, choose **Sign Up**, create an account, and launch NeoOS.
5. Backend health: `http://127.0.0.1:5001/api/health`.

See `backend/README.md` for backend API details. Never commit `.env`.

## Notes on feature scope
- Notes window currently edits/saves one primary note per user through the API; backend endpoints support note CRUD and trash/restore.
- Google OAuth and password-reset email are not configured; use email/password authentication.
- File Explorer's built-in folder cards are a visual simulation. The separate uploaded-files section is backed by the API and local disk.
- This is a local-development project, not production-hardened deployment.
