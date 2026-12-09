# Operations

[Home](../README.md) · [Troubleshooting](TROUBLESHOOTING.md)

Run commands from the repository root.

| Task | Command |
| --- | --- |
| Status | docker compose ps |
| Recent logs | docker compose logs --tail=100 |
| Follow logs | docker compose logs -f |
| Restart | docker compose restart |
| Stop/remove containers | docker compose down |
| Start/build | docker compose up -d --build |

## Update safely

Record the current commit with git rev-parse HEAD; check git status --short and preserve local work. For a clean checkout tracking main:

```bash
git pull --ff-only origin main
docker compose up -d --build
docker compose ps
curl -fsS http://127.0.0.1:8080/api/health
```

Review logs and browser behavior. If an update fails, restore the previous recorded commit with git switch --detach COMMIT_SHA (replace the placeholder), then rebuild with docker compose up -d --build. Return to main with git switch main when ready. Do not discard local changes.

Current builds do not have a dependency lockfile, so rebuilding an old commit does not guarantee byte-for-byte identical images. Versioned images and reproducible dependency resolution are future work.

## Persistence and backup

No database or Docker data volume is defined in this prototype. Keep your local .env securely backed up and retain the Git commit used for deployment. Browser layouts are stored in localStorage, not on the server. Clearing browser site data loses layout preferences. Never assume a future database is backed up by Git; document and test restore when persistence is added.

Restart policies are unless-stopped. Confirm Docker and VM start at boot if you need continuous operation.
