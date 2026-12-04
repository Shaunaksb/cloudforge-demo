export const openapiSpec = {
  openapi: "3.0.3",
  info: {
    title: "CloudForge Demo API",
    version: "1.0.0",
    description:
      "Lightweight Express.js service used to verify automated CloudForge CI/CD builds, Trivy scans, and Kubernetes NodePort deployments.",
  },
  servers: [
    {
      url: "/",
      description: "Current deployment host",
    },
  ],
  paths: {
    "/health": {
      get: {
        summary: "Health check",
        description: "Returns service status, Kubernetes pod hostname, version, and uptime.",
        responses: {
          200: {
            description: "Service is healthy",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                    service: { type: "string", example: "cloudforge-demo-api" },
                    version: { type: "string", example: "1.0.0" },
                    hostname: { type: "string", example: "cloudforge-demo-7d9f8c-abcde" },
                    uptimeSeconds: { type: "integer", example: 42 },
                    timestamp: { type: "string", format: "date-time" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/info": {
      get: {
        summary: "Runtime & container info",
        description: "Returns Node.js runtime, OS architecture, and container hostname metadata.",
        responses: {
          200: {
            description: "Runtime metadata",
          },
        },
      },
    },
    "/api/items": {
      get: {
        summary: "List sample items",
        description: "Returns sample JSON records from the deployed service.",
        responses: {
          200: {
            description: "Array of sample items",
          },
        },
      },
    },
    "/api/echo": {
      post: {
        summary: "Echo JSON payload",
        description: "Echoes back the request body along with the serving pod hostname and timestamp.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                example: { message: "Hello from CloudForge!" },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Echoed payload",
          },
        },
      },
    },
  },
};
