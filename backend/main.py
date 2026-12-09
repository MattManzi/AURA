from fastapi import FastAPI

app = FastAPI(title="AURA API", version="0.1.0", docs_url=None, redoc_url=None)

@app.get("/api/health")
def health():
    return {"status": "ok", "mode": "demo"}

@app.get("/api/snapshot")
def snapshot():
    return {
        "mode": "demo", "cpu": 18, "ramUsed": 7.4, "ramTotal": 12,
        "temperature": 48,
        "disks": [
            {"name": "SSD 1 TB", "total": 1000, "used": 410, "health": "Healthy"},
            {"name": "HDD 1 TB", "total": 1000, "used": 280, "health": "Healthy"},
            {"name": "HDD 1.5 TB", "total": 1500, "used": 780, "health": "Healthy"},
        ],
        "machines": [
            {"name": "Linux services", "type": "VM", "status": "Running", "cpu": 12, "ram": 1.2},
            {"name": "Security lab", "type": "VM", "status": "Stopped", "cpu": 0, "ram": 0},
            {"name": "Test container", "type": "LXC", "status": "Running", "cpu": 4, "ram": 0.5},
        ],
        "services": [{"name": n, "status": "Not connected"} for n in
                     ["Proxmox", "Grafana", "Uptime Kuma", "Pi-hole", "n8n", "Portainer"]],
        "network": {"download": 18.4, "upload": 3.2, "gateway": "Online", "internet": "Online"},
        "events": [
            {"time": "11:17", "message": "Example backup completed", "level": "info"},
            {"time": "10:31", "message": "Example update available", "level": "warning"},
            {"time": "09:42", "message": "Example disk check completed", "level": "info"},
        ],
    }
