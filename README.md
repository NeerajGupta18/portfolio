# Neeraj Gupta · Portfolio

A 3D story of everything I've built. Scroll, and a camera flies through nine chapters, each with its own WebGL scene: curiosity, foundations, agents, my internship at PlanetU, research, the products I've shipped, my stack, and what's next.

There's also a **Quick view** button for anyone who wants the whole thing on one screen.

## How it works

- **One fixed WebGL canvas** (Three.js with React Three Fiber) sits behind normal HTML sections.
- **Scroll drives the camera.** Each section's position on the page maps to a chapter number. The camera holds still while you read, then flies to the next set piece.
- **Nine set pieces built in code**, with no 3D model files: a glowing core, a neural network with travelling signals, a data field, an agent graph, a campus that builds itself, a double helix, four floating product screens drawn on canvas textures, a skill planet and a portal.
- **Fast on phones.** Bloom and anti-aliasing are switched off on small screens and with reduced motion. Scenes far from the camera are hidden. 3D loads in its own chunk after the page text.
- **Works without 3D.** If WebGL is missing or fails, the page shows a gradient background and all the content still works.

All text lives in `src/data.ts`.

## Run locally

    npm install
    npm run dev

## Deploy

Import the repository on Vercel. It detects Vite; no settings or environment variables are needed.

## Stack

React 18, TypeScript, Vite, Three.js, React Three Fiber, drei, postprocessing, Tailwind CSS v4.
