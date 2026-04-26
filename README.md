## MoodTracker

A simple mood-tracking app that lets users log daily emotions against a calendar view. Built with a **React 19** + **Vite** frontend (component-driven with atomic design, SCSS styling, and React Router v7) and a **Fastify 5** + **Prisma** backend API with JWT-based authentication. Data is stored in a **PostgreSQL** database managed via Docker Compose.

## Install

- `npm run up:site` # First-time setup (install deps, start DB, migrate, seed, start servers)

## Commands

- `npm run up:site` # Start everything (DB + migrate + seed + backend + frontend)
- `npm run down` # Stop everything
- `npm run up:db` # Start just the database container
- `npm run dev` # Daily development (start DB + backend + frontend)

## Dependencies

| Package              |
| -------------------- |
| react                |
| react-dom            |
| react-router-dom     |
| @vitejs/plugin-react |
| sass                 |
| vite                 |
| fastify              |
| @prisma/client       |
| @fastify/cookie      |
| @fastify/cors        |
| @fastify/jwt         |
| bcrypt               |
| dotenv               |
| fastify-plugin       |
| prisma               |
