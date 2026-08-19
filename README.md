# Zenith Infrastructure — Site Ops Platform (client demo)

Interactive mockup of a civil-engineering project management platform. Sample data only, no backend.

## Run it locally

You need [Node.js](https://nodejs.org) 18+ installed. Check with:

```
node -v
```

Then, in this folder:

```
npm install
npm run dev
```

This starts a dev server and opens it automatically at:

```
http://localhost:5173
```

If it doesn't open automatically, just visit that URL in your browser.

Press `Ctrl+C` in the terminal to stop the server.

## Presenting to a client

- Leave `npm run dev` running during the call and share your screen / browser tab.
- Click through the role switcher (left sidebar) to show how the dashboard changes per user type.
- Click a project to drill into a single project's full data (budget, materials, workforce, contractors, documents).
- Click "All projects" to go back to the company-wide view.

## Making it reachable from another device on your network

By default the dev server only listens on your machine. To let someone else on the same Wi-Fi open it (e.g. from a phone or a second laptop), run:

```
npm run dev -- --host
```

It will print a `Network:` URL (something like `http://192.168.x.x:5173`) — share that instead of localhost.

## Editing the data

All sample data (projects, budgets, materials, workforce, etc.) lives near the top of `src/App.jsx` in the `PROJECTS` array, plus a few smaller arrays further down (`INVOICES`, `MATERIAL_REQUESTS`, `EMPLOYEES`). Edit those and the dev server will hot-reload automatically.
