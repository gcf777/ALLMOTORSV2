# Project Overview

This project is a Replit React/Vite + Express app updated for All Motors, using real public inventory and contact information extracted from the current All Motors website.

# Project Structure

- `client/` contains the React frontend and styling.
- `client/src/data/allMotors.ts` contains the structured All Motors contact data and vehicle inventory pulled from the current public site.
- `client/src/pages/DetailsMobile.tsx` renders the All Motors premium landing page, filters, catalog, vehicle detail dialog, WhatsApp CTAs, and footer.
- `server/` contains the Express server, Vite development middleware, and production static serving.
- `shared/` contains shared Drizzle schema definitions.
- `script/build.ts` builds the client and bundles the server for production.

# Replit Runtime

- Development command: `npm run dev`
- Development port: `5000`
- Production build command: `npm run build`
- Production start command: `npm run start`

# Data Source

- Homepage source: `https://www.allmotors.com.br/index.php`
- Inventory source: `https://www.allmotors.com.br/estoque.php`
- Vehicle detail pages: `https://www.allmotors.com.br/estoque-detalhe.php?id=...`

# Notes

- The app is configured to bind to `0.0.0.0` and use `PORT` with a fallback of `5000`.
- Database schema synchronization is handled with `npm run db:push`.
- Vehicle images are referenced from the public All Motors site URLs rather than copied into the project.
