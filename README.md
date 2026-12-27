# Live Chat

A portfolio project for real-time messaging, with a React frontend and a TypeScript backend. Users can sign in, chat live, view persistent message history, and preview Markdown-formatted messages.

## Stack

- **Frontend:** React, TypeScript, Vite, Socket.IO
- **Backend:** NestJS (Express), TypeScript, MongoDB, Socket.IO

## Run locally

Requires Node.js, pnpm, and MongoDB. Configure the backend and frontend environment files using their example instructions.

1. Start the backend by following [backend setup](./backend/README.md).
2. Start the frontend by following [frontend setup](./frontend/README.md).

The backend runs on port `5000` by default; the frontend uses Vite's development server.

## Deployment

- **Backend:** Runs in my homelab on a Debian VM hosted by Proxmox VE, deployed with Coolify, and exposed through Cloudflare Tunnel.
- **Frontend:** Hosted on Firebase Hosting.

## Project structure

- [`frontend/`](./frontend/) — chat interface and client-side services
- [`backend/`](./backend/) — API, authentication, and real-time messaging
