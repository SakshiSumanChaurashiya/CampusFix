# CampusFix — College Campus Complaint & Maintenance Management System

A full-stack starter implementation using React + Vite, Express, MongoDB/Mongoose, JWT and Multer.

## Requirements
- Node.js 18+
- MongoDB Atlas database (or local MongoDB)

## 1. Configure MongoDB and admin
```bash
cd server
cp .env.example .env
```
Edit `server/.env`: set `MONGODB_URI`, a long random `JWT_SECRET`, and a strong `ADMIN_PASSWORD`. Keep this file private.

## 2. Install and run backend
```bash
cd server
npm install
npm run seed-admin
npm run dev
```
API runs at http://localhost:5000. Health check: http://localhost:5000/api/health.

## 3. Install and run frontend (new terminal)
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open the Vite URL shown (usually http://localhost:5173).

## First use
- Register a student account in the UI.
- Admin login uses the `ADMIN_EMAIL` and `ADMIN_PASSWORD` configured in `server/.env` after running `npm run seed-admin`.
- Staff can be created by an authenticated admin using `POST /api/admin/staff` with JSON `{ "name":"...", "department":"...", "specialization":"...", "contact":"..." }`.

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `POST /api/complaints`, `GET /api/complaints/my`, `GET /api/complaints/:id`
- `GET /api/admin/stats`, `GET /api/admin/complaints`
- `PATCH /api/admin/complaints/:id/assign`, `PATCH /api/admin/complaints/:id/status`
- `GET /api/admin/staff`, `POST /api/admin/staff`

Images are stored locally in `server/uploads` (5 MB max; JPEG/PNG/WebP). For deployment, use persistent storage or an object-storage service.

## Notes
- Registration always creates a student; role cannot be supplied by the client.
- Admin is provisioned only through the seed script.
- API uses JWT bearer tokens. This educational starter stores the token in browser localStorage; for production, prefer secure httpOnly cookies and add rate limiting, stricter validation, and managed image storage.
