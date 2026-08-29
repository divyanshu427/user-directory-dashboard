# User Directory Dashboard

Small React app that pulls users from the JSONPlaceholder API, lists them as
cards, lets you filter by name/email, and shows full details in a modal.

Live: https://divyanshu427.github.io/user-directory-dashboard/

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Tailwind vs Bootstrap

I used Bootstrap only for structure — the layout grid (Container/Row/Col) and
the detail Modal. Everything else (typography, colours, spacing, hover/focus,
card styling) is Tailwind, plus one custom CSS class for the card fade-in
animation. Bootstrap stays on the outer wrappers and Tailwind on the content, so
they don't collide and there are no `!important` hacks.

## Stack

React 19 + Vite, React-Bootstrap, Tailwind CSS.
