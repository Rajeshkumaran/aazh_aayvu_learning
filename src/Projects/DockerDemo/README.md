# Docker Demo

A small React application that displays Aazh Aayvu videos and Shorts in a
YouTube-inspired interface. Like counts are stored temporarily in React state
and reset when the page refreshes.

[Back to Projects](../README.md) · [Back to Root README](../../../README.md)

## What You Will Learn

- Run a React application locally with Vite
- Build a Docker image
- Build the React application inside an image
- Run the built application inside a container
- Open the containerized application in a browser

## Run Locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite.

## Run with Docker

Requires Docker.

```bash
docker build -t docker-demo .
docker run --rm -p 5173:5173 docker-demo
```

Open `http://localhost:5173`.

Press `Ctrl+C` to stop the container. The `--rm` option removes the stopped
container automatically.

## Next Step

Add PostgreSQL and persist the reaction counts.
