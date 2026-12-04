import express from "express";
import os from "node:os";
import swaggerUi from "swagger-ui-express";
import { openapiSpec } from "./openapi.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const APP_VERSION = process.env.APP_VERSION || "1.0.0";

app.use(express.json());

const getHealthPayload = () => ({
  status: "ok",
  service: "cloudforge-demo-api",
  version: APP_VERSION,
  hostname: os.hostname(),
  uptimeSeconds: Math.floor(process.uptime()),
  timestamp: new Date().toISOString(),
});

app.get("/", (_req, res) => {
  const health = getHealthPayload();
  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CloudForge Demo API — Health</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      width: 100%;
      max-width: 560px;
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 14px;
      padding: 28px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.4);
      color: #34d399;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
    }
    h1 { font-size: 24px; color: #f8fafc; margin-bottom: 6px; }
    .subtitle { color: #94a3b8; font-size: 14px; margin-bottom: 22px; }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 24px;
    }
    .metric {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 12px 14px;
    }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; }
    .value { font-size: 14px; font-weight: 600; color: #f1f5f9; margin-top: 4px; word-break: break-all; font-family: ui-monospace, monospace; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; }
    a.btn {
      text-decoration: none;
      padding: 10px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      transition: opacity 0.15s;
    }
    a.btn:hover { opacity: 0.9; }
    .primary { background: #06b6d4; color: #082f49; }
    .secondary { background: #0f172a; color: #cbd5e1; border: 1px solid #334155; }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge"><span class="dot"></span> Healthy &amp; Running</div>
    <h1>CloudForge Demo API</h1>
    <p class="subtitle">Deployed and serving live traffic via Kubernetes NodePort.</p>
    <div class="grid">
      <div class="metric">
        <div class="label">Service</div>
        <div class="value">${health.service}</div>
      </div>
      <div class="metric">
        <div class="label">Version</div>
        <div class="value">v${health.version}</div>
      </div>
      <div class="metric">
        <div class="label">Pod Hostname</div>
        <div class="value">${health.hostname}</div>
      </div>
      <div class="metric">
        <div class="label">Uptime / Node</div>
        <div class="value">${health.uptimeSeconds}s · ${process.version}</div>
      </div>
    </div>
    <div class="actions">
      <a class="btn primary" href="/docs">Open Swagger Docs (/docs)</a>
      <a class="btn secondary" href="/health">Health JSON (/health)</a>
      <a class="btn secondary" href="/api/info">Runtime Info (/api/info)</a>
    </div>
  </main>
</body>
</html>`);
});

app.get("/health", (_req, res) => {
  res.json(getHealthPayload());
});

app.get("/api/info", (_req, res) => {
  res.json({
    service: "cloudforge-demo-api",
    version: APP_VERSION,
    hostname: os.hostname(),
    platform: process.platform,
    arch: process.arch,
    nodeVersion: process.version,
    port: PORT,
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/items", (_req, res) => {
  res.json({
    servedBy: os.hostname(),
    items: [
      { id: 1, name: "Kubernetes Pod", status: "Running" },
      { id: 2, name: "NodePort Service", status: "Exposed" },
      { id: 3, name: "Trivy Security Scan", status: "Completed" },
    ],
  });
});

app.post("/api/echo", (req, res) => {
  res.json({
    received: req.body ?? {},
    servedBy: os.hostname(),
    timestamp: new Date().toISOString(),
  });
});

app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(openapiSpec, { customSiteTitle: "CloudForge Demo API Docs" })
);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`CloudForge Demo API listening on http://0.0.0.0:${PORT}`);
});
