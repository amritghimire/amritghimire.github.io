# Personal Website

The source of [amritghimire.com](https://amritghimire.com), built with Astro. Needs Node 22.

## Running

```bash
npm install
npm run dev
```

Search only works on a full build: `npm run build`, then `npm run preview`.

## Checking

```bash
npm run check
npm run build && npm test
```

## Where things are

- `contents/`: posts, poems, policy pages, and the details used on the About page
- `src/`: pages, layout and styles
- `public/`: images and files copied to the site as they are

Pushing to `main` publishes the site.
