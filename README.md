# Todo List

Vanilla TypeScript client and Node.js TypeScript API.

## Structure

```text
client/   Vite frontend
server/   Express API
```

## Docker

Build and run the production-like stack:

```bash
docker compose up --build
```

The application is exposed on port `80`.

```text
/       frontend static files
/api/*  proxied to the server container
```

Stop the stack:

```bash
docker compose down
```

## Server

The server listens on port `3000` inside the Docker network. It is not published directly to the host.

## Local Development

Start the API:

```bash
cd server
npm run dev
```

Start the client in another terminal:

```bash
cd client
npm run dev
```

In development, Vite proxies `/api/*` requests to the local server on port `3000`.
