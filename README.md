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

Use Node.js `20.19.0` or newer.

Install dependencies from the repository root:

```bash
npm install
```

Start the API:

```bash
npm run dev:server
```

Start the client in another terminal:

```bash
npm run dev:client
```

Build both applications:

```bash
npm run build
```

In development, Vite proxies `/api/*` requests to the local server on port `3000`.
