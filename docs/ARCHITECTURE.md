# Architecture

[Home](../README.md) · [Modules](MODULES.md) · [API](API.md)

## Current implementation

```mermaid
flowchart TD
    B[Browser or SSH forwarded localhost] --> W
    subgraph VM[Docker host / recommended Debian VM]
      W[Caddy web container] -->|/api/*| A[FastAPI container]
      W --> S[React static assets]
      A --> F[Static demo snapshot]
    end
    B --> L[Browser localStorage layout]
```

Frontend: React, TypeScript, Vite, custom CSS. No Tailwind or ECharts is currently used. Backend: Python and FastAPI, served by Uvicorn. Caddy serves the compiled assets and proxies API requests over the internal Compose network. Only web port 8080 is published by default, bound to loopback. Backend runs as a non-root user with read-only filesystem, dropped capabilities and temporary /tmp.

The frontend fetches the snapshot every 10 seconds, with a five-second timeout. The clock updates every second. Data is held in React state; no database or metric history exists.

## Target architecture

Use a modular monolith, with collectors behind a shared backend contract. Start with read-only Proxmox API calls; use a restricted host-level collector for physical sensors and SMART. VM/container-local metrics must not be mistaken for host metrics. Docker monitoring should use a narrowly scoped integration, never an unrestricted Docker socket.

Future data storage: SQLite for settings and bounded metric retention. Future security: authenticated sessions, TLS, token separation, auditing and network isolation. These features are not present today.

## Design rules

Keep each integration independently replaceable. Represent unavailable/stale data explicitly. Use bounded polling, timeouts and retention. Avoid hardcoded host addresses and credentials. Prefer small components and tests to premature microservices.
