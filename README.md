# SathyaOps portfolio

    npm install
    npm run dev      # local preview
    npm run build    # production files in dist/ (deploy to Vercel as a Vite project)

## Before going live
- `src/data.ts`: check `HANDLE_URL` (assumes @sathya.ops is on Instagram).
- `src/assets/`: the showcase images are concept mockups with sample data. Swap in real screenshots when you have them.
- The contact form opens the visitor's email app. It does not send by itself.

## Living portrait
- Pictures: `src/assets/face/`. She blinks, follows the cursor and can be pulled.
- To add expressions, add a picture with the matching name (e.g. `kiss.webp`, `grin.webp`), aligned with `rest.webp`.
