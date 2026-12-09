# Troubleshooting

[Home](../README.md) · [Installation](INSTALLATION.md)

| Symptom | Check / action |
| --- | --- |
| docker command missing | Install Docker Engine/Desktop and Compose v2 |
| Cannot connect to Docker daemon | Start Docker; check authorized user or sudo |
| Build fails | Read build output; verify internet and registry access; retry with docker compose build |
| Port already allocated | Change AURA_PORT in .env to a free port; recreate |
| API unhealthy | docker compose logs --tail=100 api |
| Web page unavailable | docker compose ps; docker compose logs --tail=100 web |
| API unavailable in UI | curl health endpoint on Docker host; inspect API and proxy logs |
| Remote browser cannot connect | Use SSH tunnel; check VM SSH access and local port |
| Old layout or missing new modules | Customize, restore from library, or Reset layout |
| Metrics never change | Expected: current snapshot is static demo data |

Useful diagnostics:

```bash
docker compose config
docker compose ps
docker compose logs --tail=100
curl -v http://127.0.0.1:8080/api/health
```

Use the configured port if changed. Before sharing output publicly, remove credentials, addresses and other sensitive details. Do not solve connectivity issues by exposing the Docker socket or disabling security controls.
