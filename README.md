# CloudForge Demo API

Minimal Express.js service with a live health status page (`/`), JSON health check (`/health`), and Swagger UI (`/docs`).

A `Dockerfile` is intentionally omitted so CloudForge demonstrates automatic Node.js stack detection (`Port 3000`) and Dockerfile generation during deployment.

## Endpoints
- `GET /` — HTML status & health page
- `GET /health` — JSON health payload (pod hostname, version, uptime)
- `GET /docs` — Interactive Swagger UI
- `GET /api/info` — Container/runtime metadata
- `GET /api/items` — Sample JSON items
- `POST /api/echo` — Echo JSON body
