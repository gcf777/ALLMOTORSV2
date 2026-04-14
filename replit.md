# Project Overview

This project is a Figma import migrated to run on Replit. It uses a React/Vite client served through an Express backend.

# Project Structure

- `client/` contains the React frontend and styling.
- `server/` contains the Express server, Vite development middleware, and production static serving.
- `shared/` contains shared Drizzle schema definitions.
- `script/build.ts` builds the client and bundles the server for production.

# Replit Runtime

- Development command: `npm run dev`
- Development port: `5000`
- Production build command: `npm run build`
- Production start command: `npm run start`

# Notes

- The app is configured to bind to `0.0.0.0` and use `PORT` with a fallback of `5000`.
- Database schema synchronization is handled with `npm run db:push`.