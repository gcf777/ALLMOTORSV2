# All Motors — Digital Showroom

Premium digital showroom for All Motors, a Brazilian luxury car dealership in Goiânia, GO. Built as a React/Vite + Express single-page application.

## Design System — Elite Edition

- **Palette:** Obsidian Black `#000000` (background) · Polar White `#FFFFFF` (text) · Rosso Corsa `#FF0000` (accents only)
- **Border radius:** `0px` globally (enforced via CSS reset)
- **Typography:** System sans-serif, wide letter-spacing (`tracking-[0.16em]` to `tracking-[0.32em]`), all-caps labels
- **Dividers:** 1px `#303030` Steel Gray lines — no shadows, no glows
- **Navigation:** Ghost (transparent), sticky, red underline on hover
- **Hero:** Full-bleed Ferrari F8 Spider (id 4303) background, animated scale-in, stats strip at bottom

## Project Structure

- `client/src/data/allMotors.ts` — 24 vehicles (scraped live from allmotors.com.br/estoque.php, May 2026), contact info, brands/fuels arrays
- `client/src/pages/DetailsMobile.tsx` — single-page app: nav, hero, catalog grid, vehicle dialog, consultoria, CTA strip, footer
- `client/src/index.css` — Elite Edition CSS tokens, zero border-radius reset, scrollbar styling
- `tailwind.config.ts` — Tailwind ESM config with shadcn color tokens
- `server/routes.ts` — Express API (minimal, placeholder)
- `shared/schema.ts` — Drizzle schema (users table only, not used by front-end)

## Data Source

- Homepage: `https://www.allmotors.com.br/index.php`
- Inventory: `https://www.allmotors.com.br/estoque.php`
- Gallery: `https://www.allmotors.com.br/galeria.php`
- Detail pages: `https://www.allmotors.com.br/estoque-detalhe.php?id=...`
- Images: `https://www.allmotors.com.br/img/veiculos/<timestamp>_<index>.<ext>`

## Vehicle Inventory (24 vehicles as of May 2026)

| ID | Brand | Model | Price |
|---|---|---|---|
| 4329 | BMW | M3 Competition | R$ 669k |
| 4348 | BMW | M2 Coupé | R$ 585k |
| 4271 | Cadillac | Escalade Premium Luxury | R$ 1.68M |
| 4303 | Ferrari | F8 Spider (hero) | R$ 3.75M |
| 4346 | Jaguar | F-Type P300 R-Dynamic Cabrio | R$ 500k |
| 4310 | Lamborghini | Hurácan Técnica LP 640-2 | R$ 4M |
| 4154 | Mercedes-Benz | AMG GLE53 4Matic | R$ 780k |
| 4308 | Mercedes-Benz | AMG GT 63s E-Performance 4Door | R$ 1.5M |
| 4299 | Mercedes-Benz | GLB35 AMG 4Matic | R$ 330k |
| 4300 | Mercedes-Benz | S63 AMG E-Performance 4Matic+ | R$ 1.5M |
| 4311 | Mini | John Cooper Works-E | R$ 270k |
| 4340 | Mini | Countryman S E Top ALL4 (Preta) | R$ 319k |
| 4347 | Mini | Countryman S E Top ALL4 (Prata) | R$ 319k |
| 4342 | Porsche | Panamera 4 E-Hybrid Platinum Ed. | R$ 660k |
| 4343 | Porsche | 911 Turbo Cabriolet | R$ 790k |
| 4309 | Porsche | 911 Targa 4 GTS | R$ 1.25M |
| 4333 | Porsche | 911 Turbo S (Branca) | R$ 1.45M |
| 4334 | Porsche | 911 Turbo S (Vermelha) | R$ 1.42M |
| 4352 | Porsche | 911 Carrera 992.2 | R$ 949k |
| 4344 | Porsche | Cayenne SUV | R$ 299k |
| 4345 | Porsche | Cayenne Coupé E-Hybrid Platinum Ed. | R$ 599k |
| 4350 | Porsche | Macan GTS | R$ 590k |
| 4304 | Porsche | Cayenne S | R$ 780k |
| 4341 | Toyota | SW4 Diamond | R$ 349k |

## Runtime

- Dev: `npm run dev` → port 5000
- Build: `npm run build`
- Start: `npm run start`
- DB push: `npm run db:push`

## Key Technical Notes

- All vehicle images use `onError` fallback to an inline SVG placeholder with AM logo — no broken image icons
- `lazy` loading on all catalog images
- Border-radius zeroed globally via `border-radius: 0 !important` in CSS base layer
- Scrollbar styled to match brand (black track, `#303030` thumb, red on hover)
- Nav becomes opaque (`bg-black/95 backdrop-blur`) on scroll > 40px
- Brands and fuels arrays are auto-derived from vehicle data
