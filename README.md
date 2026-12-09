# AURA — Home Server Command Center

<p align="center"><img width="146" alt="AURA logo" src="https://github.com/user-attachments/assets/1db6067e-832b-43ee-b332-9978b241170f" /></p>

**Your infrastructure, under control.**

![Version](https://img.shields.io/badge/version-0.1.1-00b8d4)
![Status](https://img.shields.io/badge/status-demo_prototype-orange)
![Deployment](https://img.shields.io/badge/deployment-Docker_Compose-blue)

AURA is a self-hosted, modular home server dashboard inspired by futuristic control rooms and Homepage's service overview. Its goal is to centralize hardware, storage, virtual machines, containers, network and services in one interface. No AI or voice assistant is included.

> **Current status:** source code is available; build and runtime validation are pending. All readings are simulated. Authentication and live integrations are not implemented. Keep the prototype bound to loopback; do not expose it directly to the LAN or internet.

## Features

| Area | Available today | Planned |
| --- | --- | --- |
| Hardware | Demo CPU, RAM, temperature | Host telemetry, load, uptime, history |
| Storage | Demo used/free capacity and health per disk | Real capacity, SMART, I/O |
| Virtualization | Demo VM/LXC list and resource use | Read-only Proxmox API |
| Services | Configurable browser-local links | Live availability |
| Docker | Placeholder panel | Restricted container monitoring |
| Network | Demo RX/TX and reachability | Interface and connectivity metrics |
| Operations | Example events, security placeholders | Logs, backup status, alerts |
| Music | Local files and direct audio streams via browser | Server speaker playback |
| Energy | Manual energy calculator | Meter integration |
| Layout | Hide, restore, reorder, cross-area placement, width toggle, profiles, JSON import/export | Free-form resizing |

Desktop layout: hardware/storage/network on the left; workloads and services on the right; operations below. Responsive layout stacks panels on small screens.

## Quick start

Requires Git, Docker Engine (or Docker Desktop) and Docker Compose v2.

```bash
git clone https://github.com/MattManzi/AURA.git
cd AURA
cp .env.example .env
docker compose up -d --build
docker compose ps
```

Open [http://localhost:8080](http://localhost:8080). For installation on a remote server, use an SSH tunnel from your workstation:

```bash
ssh -N -L 8080:127.0.0.1:8080 user@SERVER_IP
```

Replace the user and server address with your Debian VM details. Open the same localhost URL while the tunnel is running.

Full instructions: [Installation](docs/INSTALLATION.md). For immediate diagnostics: [Troubleshooting](docs/TROUBLESHOOTING.md).

## Architecture

```mermaid
flowchart LR
    B[Browser] --> W[Caddy + React]
    W -->|/api/*| A[FastAPI demo API]
    A -. future .-> P[Proxmox read-only API]
    A -. future .-> H[Host telemetry]
    A -. future .-> D[Restricted Docker integration]
```

The recommended deployment target is a Debian VM on Proxmox, not the hypervisor itself. The current implementation has two containers and no database. SQLite, authentication, historical metrics and live integrations are planned.

## Repository layout

```text
AURA/
├── frontend/
│   ├── src/
│   │   ├── main.tsx       # Dashboard, navigation, layout state
│   │   ├── modules.tsx    # Module registry and rendering
│   │   └── style.css      # HUD design and responsive layout
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── Caddyfile          # Static frontend and API proxy
│   └── Dockerfile
├── backend/
│   ├── main.py           # Demo snapshot and health endpoints
│   ├── requirements.txt
│   └── Dockerfile
├── docs/                 # Installation, usage and engineering guides
├── compose.yaml
├── .env.example
├── .gitignore
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

## Documentation

- [Dashboard v0.1.1](docs/V0.1.1.md)
- [Music and audio setup](docs/MUSIC.md)

| Guide | Purpose |
| --- | --- |
| [Quick start](docs/QUICKSTART.md) | Start the demo quickly |
| [Installation](docs/INSTALLATION.md) | Local and Proxmox VM deployment |
| [User guide](docs/USER_GUIDE.md) | Navigate and customize the dashboard |
| [Architecture](docs/ARCHITECTURE.md) | Containers, data flow and future integrations |
| [Module development](docs/MODULES.md) | Add and maintain widgets |
| [API reference](docs/API.md) | Current endpoints and data model |
| [Operations](docs/OPERATIONS.md) | Logs, upgrades, rollback and recovery |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | Common errors and diagnostics |
| [Roadmap](docs/ROADMAP.md) | Planned releases and acceptance criteria |
| [Original project report](docs/PROJECT_REPORT.md) | Design goals and initial proposal |
| [Contributing](CONTRIBUTING.md) | Development and contribution workflow |
| [Security](SECURITY.md) | Deployment limits and vulnerability reporting |
| [Changelog](CHANGELOG.md) | Project history |

## License

No license has been selected yet. Public visibility does not grant an open-source license.

**AURA — Your infrastructure, under control.**
