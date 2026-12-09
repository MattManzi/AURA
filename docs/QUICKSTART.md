# AURA 0.1.0 — prototype

Prerequisites: Docker Engine and Docker Compose v2 on a development machine or Linux services VM.

```sh
git clone https://github.com/MattManzi/AURA.git
cd AURA
cp .env.example .env
docker compose up -d --build
docker compose ps
```

Open http://localhost:8080. For a remote VM, use SSH local forwarding:
`ssh -L 8080:127.0.0.1:8080 user@server` and open the same URL on your workstation.

This prototype is **demo only**, with no authentication or real infrastructure integrations. Keep the default loopback binding; do not expose it on the LAN or internet until authentication and TLS are implemented. The API is not published externally.

## Modules

Each module in frontend/src/modules.tsx has a unique ID, title, group and render function. Register additional modules in the array. The dashboard groups hardware on the left, services on the right, and operations below. Customize mode supports hiding, adding and reordering modules. Preferences are stored locally in the browser. Group placement is fixed by the registry; free resizing and cross-group moves are future work.

## Next steps

- Authenticated sessions and HTTPS.
- Proxmox read-only integration.
- Configurable service URLs and availability checks.
- Physical host metrics collector with least privilege.
- Persistent configuration and metric history.
- Automated builds, tests and reproducible dependency lockfiles.

No AI, voice control, Docker socket mounting or destructive commands are included.
