# Bhindi Online

Bhindi Online is a real-time chat app with account signup, private messaging, profile images, and Socket.IO presence.

## Run with Docker Compose

Requirements: Docker Engine/Desktop with the Compose plugin, plus a MongoDB database (MongoDB Atlas works).

1. Configure `backend/.env` with `MONGODB_URI`, `JWT_SECRET`, and your Cloudinary credentials. The existing local env file is ignored by Git and excluded from the Docker build context.
2. Start the app from the project root:

   ```sh
   docker compose up --build -d
   ```

3. Open <http://localhost:3000>. The frontend proxies API and Socket.IO traffic to the backend container. The backend health check gates frontend startup.

To use a different browser origin, set `FRONTEND_URL` in the shell before starting Compose. For PowerShell:

```powershell
$env:FRONTEND_URL = 'https://chat.example.com'
docker compose up --build -d
```

To stop the app, run `docker compose down`. The database remains external; the app does not store MongoDB data in a local container volume.

## Run locally without Docker

Requirements: Node.js 22+ and npm. Configure `backend/.env` as above, and optionally set `FRONTEND_URL=http://localhost:5173` there.

```sh
cd backend
npm ci
npm run dev
```

In another terminal:

```sh
cd frontend
npm ci
npm run dev
```

Open <http://localhost:5173>. Vite proxies API and Socket.IO calls to `http://localhost:8000` by default. Set `VITE_BACKEND_URL` in `frontend/.env` only when your API is hosted separately; its origin must also be allowed by the backend's `FRONTEND_URL` setting.

## Production deployment

The Compose setup builds both images from the checked-in Dockerfiles. The frontend uses Nginx to serve the Vite build and proxy `/api/` and `/socket.io/` to the backend service. For a separately hosted frontend, configure `VITE_BACKEND_URL` at build time and set the backend `FRONTEND_URL` to the exact frontend origin. Use HTTPS in production so the HTTP-only auth cookie can be sent securely.

The backend health endpoint is `GET /` and returns `{"message":"Backend is running"}`. To inspect service status and logs:

```sh
docker compose ps
docker compose logs -f backend frontend
```

## Project layout

- `backend/`: Express, MongoDB, authentication, uploads, and Socket.IO.
- `frontend/`: React, Vite, Redux, and the Nginx production image.
- `docker-compose.yml`: local deployment orchestration.
