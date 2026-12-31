# Kasir App

A web-based point of sale app for cafés and restaurants. Currently in development.

## Requirements
- Node.js
- PostgreSQL

## Running the backend
1. Go to the backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env`, then fill in the values
4. Set up the database:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```
5. Start the server: `npm run dev`
6. Open http://localhost:3000/health

## Admin account
The seeder creates it from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`.
