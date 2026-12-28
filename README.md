# Vibol Ul portfolio

React, TypeScript, Three.js (React Three Fiber, Drei), GSAP, Framer Motion, Tailwind CSS, Lucide.

## Run it

Install Node.js 22 or newer, then in this folder:

    npm install
    npm run dev        # open the address it prints

## Publish it

`npm run build` creates `dist/`. Upload that folder to Netlify, Vercel or GitHub Pages.
A ready-made `dist/` is included. Opening `dist/index.html` by double-click will not work; it needs a web server
(`npm run preview`, or any host).

## Before you publish

1. `src/data/profile.ts`: add your email, LinkedIn, GitHub and Telegram.
2. `public/Vibol-Ul-CV.pdf`: replace with your real CV (this one is a basic draft).
3. `src/data/content.ts`: check the skill descriptions, lab points, project details and journey text.
   To show a project's GitHub button, add `github: 'https://...'` to that project.
4. Project pictures are illustrations (`src/components/Preview.tsx`). Swap in screenshots when you have them.
5. Run `npm run build` again.

## Structure

    src/data                 portfolio content and profile details
    src/sections             top-level page sections
    src/components           shared UI, navigation and previews
    src/hooks                reusable browser hooks
    src/avatar               3D avatar scene and model creation
