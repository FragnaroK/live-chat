<p align="center">
    <img src="public/logo.svg" alt="Live Chat logo" />
</p>

# Live Chat Frontend

A React and TypeScript single-page chat app, part of the [Live Chat portfolio project](https://github.com/FragnaroK/live-chat). It features real-time messaging, Markdown previews, authentication, and light/dark themes.

## Run locally

Requires Node.js and pnpm. Start the backend first, then install frontend dependencies:

```bash
pnpm install
```

Create `env.json` in this directory (it is gitignored) to point the app to your backend:

```json
{
  "API_URL": { "encode": false, "value": "http://localhost:5000" },
  "LOGGING": { "encode": false, "value": true }
}
```

Start the development server:

```bash
pnpm dev
```

## Deployment

The frontend is hosted on Firebase Hosting.

## Checks

```bash
pnpm build
pnpm lint
```
