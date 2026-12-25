# Rucha's birthday site
Run: `npm install` then `npm run dev`

**Photos:** copy yours into `public/photos/`, then update the paths in `src/config.js` (e.g. `/photos/together.jpg`). Keep each under about 500 KB.

**Deploy:** push to GitHub and import it in Vercel (preset: Vite), or run `npx vercel`.

## Structure
    src/config.js        names, message, wishes, photo paths
    src/App.jsx          page flow
    src/components/      Welcome, Hero, Message, Memories, Surprise, Finale, Effects
    public/photos/       images
