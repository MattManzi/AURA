# Installation

[Home](../README.md) · [Troubleshooting](TROUBLESHOOTING.md)

## 1. Requirements

- Git, Docker Engine or Docker Desktop, Docker Compose v2.
- Network access to GitHub and dependency/image registries during build.
- For server deployment: a supported Debian Linux VM with SSH access and a normal administrative account.
- Suggested starting VM allocation: 2 vCPU, 2 GiB RAM, 20 GiB disk; estimates only, measure after deployment.

## 2. Choose a target

### Workstation (macOS, Linux or Windows)

Install Docker Desktop where appropriate, start it, and verify in a terminal:

```bash
git --version
docker version
docker compose version
```

Commands below use a POSIX shell; on Windows use Git Bash or WSL with Docker integration, or replace cp with Copy-Item in PowerShell.

### Proxmox

Create a dedicated Debian services VM (not a container and not the Proxmox host). Attach a virtual disk, network bridge and Debian installer ISO, install Debian with SSH server, then apply OS updates. Enable VM start at boot after successful testing.

Install Git and curl in the VM:

```bash
sudo apt update
sudo apt install git curl
```

Install Docker Engine and Compose plugin using the [official Debian guide](https://docs.docker.com/engine/install/debian/), matching your Debian release. Do not mix conflicting Docker packages. Verify with `sudo docker version` and `sudo docker compose version`. On Linux, prefix Docker commands with sudo unless your account is already authorized. Docker group membership is effectively root-level access.

## 3. Clone and configure

```bash
git clone https://github.com/MattManzi/AURA.git
cd AURA
cp .env.example .env
docker compose config
```

| Variable | Default | Meaning |
| --- | --- | --- |
| AURA_BIND | 127.0.0.1 | Web port binding; keep loopback in this prototype |
| AURA_PORT | 8080 | Host-side web port |

No Proxmox tokens or real infrastructure configuration are supported yet. Do not commit .env.

## 4. Build and start

```bash
docker compose up -d --build
docker compose ps
docker compose logs --tail=100
curl -fsS http://127.0.0.1:8080/api/health
```

Expected API health: status ok, mode demo. The API container has an internal health check; the web container depends on API health. Open http://localhost:8080 on the Docker host. If the port is occupied, set AURA_PORT to an available port and recreate the containers.

## 5. Access from your Mac

For deployment on a Debian VM, run on the Mac:

```bash
ssh -N -L 8080:127.0.0.1:8080 user@SERVER_IP
```

Replace the placeholders. Keep the terminal open and browse to http://localhost:8080. If the VM uses a different host port, change the destination port in the tunnel. If the Mac's local port is occupied, change the first port and the browser URL.

Do not change the binding to 0.0.0.0 or forward the web port through your router. Authentication and TLS are still planned.

## 6. Verify

Confirm that the page displays DEMO MODE, that hardware/storage/VM cards render, and that Customize can remove, restore and reorder widgets. Refresh the browser to check layout persistence. No real host data should appear. Use the [troubleshooting guide](TROUBLESHOOTING.md) if anything fails.

The project has not yet been build-tested or deployed. These are intended installation steps, not a verified installation record.
