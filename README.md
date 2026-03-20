# MangaFlow Prototype (Frontend Only)

This is a beginner-friendly prototype web app for an AI manga creator.

Important:
- No backend
- No real APIs
- No database
- Uses mock data and fake AI behavior

## What this prototype includes

1. Home page
   - Title: AI Manga Creator
   - Story idea input
   - "Generate Storyboard" button
2. Character Setup page
   - Add 1-2 characters (name + short description)
   - Placeholder avatars
3. Storyboard page
   - Shows 3-4 manga-like panels from fake AI output
4. Edit page
   - Edit dialogue text
   - Reorder panels (Move Up/Move Down)

## How to run

1. Install Node.js (LTS): https://nodejs.org
2. Open terminal in this folder:
   - `cd mangaflow-prototype`
3. Install packages:
   - `npm install`
4. Run development server:
   - `npm run dev`
5. Open browser:
   - http://localhost:3000

## Notes

- The fake AI panel generation lives in `src/lib/mockData.ts`.
- App state is stored in browser `localStorage`.
- This is intentionally simple so beginners can learn the flow.
