# Quick start

[Home](../README.md) · [Full installation](INSTALLATION.md)

Install Git and Docker with Compose v2 on your workstation or dedicated Linux services VM.

```bash
git clone https://github.com/MattManzi/AURA.git
cd AURA
cp .env.example .env
docker compose up -d --build
docker compose ps
curl -fsS http://127.0.0.1:8080/api/health
```

Expected health response: `{"status":"ok","mode":"demo"}`. Open http://localhost:8080. For remote viewing, follow the SSH forwarding instructions in the installation guide.

**Demo only:** no authentication, real metrics or administrative controls. Keep the default loopback binding. Builds have not yet been validated.

Stop with `docker compose down`. See [operations](OPERATIONS.md) for upgrades and rollback.
