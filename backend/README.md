# Live Chat Backend

The API and real-time messaging server for [Live Chat](https://github.com/FragnaroK/live-chat), built with NestJS (Express), TypeScript, MongoDB, and Socket.IO.

Features include JWT authentication, persistent chat history, message sanitization, and real-time delivery.

## Run locally

Requires Node.js, pnpm, and MongoDB.

```bash
pnpm install
cp .env.example .env
```

Set `MONGO_URI` to your database (include its database name, such as `/live-chat`), and configure `JWT_KEY` and `ORIGIN` in `.env`. Then start the server:

```bash
pnpm dev
```

API documentation: [http://localhost:5000/chat](http://localhost:5000/chat)

## Mock data

From this directory, import the sample accounts and messages with MongoDB Database Tools:

```bash
mongoimport --uri="mongodb://localhost:27017/live-chat" --collection=chatusers --jsonArray --mode=upsert --upsertFields=_id --file=mock-data/chatusers.json
mongoimport --uri="mongodb://localhost:27017/live-chat" --collection=chatmessages --jsonArray --mode=upsert --upsertFields=_id --file=mock-data/chatmessages.json
```

All sample accounts use `password`. These credentials are for local development only.

## Deployment

The backend runs in my homelab on a Debian VM hosted by Proxmox VE, is deployed with Coolify, and is exposed through Cloudflare Tunnel.

In Coolify, use `pnpm build:deploy` as the build command and `pnpm start` as the start command. The regular `pnpm build` runs database-backed tests that clear chat collections, so never make production `MONGO_URI` available during builds. Provide it at runtime only.

## Checks

```bash
pnpm test
pnpm lint
pnpm build
```
