# API reference

[Home](../README.md)

Requests are served through Caddy at /api/*; the backend port is not published. All endpoints are GET and return JSON. There is no authentication in this prototype.

| Endpoint | Description |
| --- | --- |
| /api/health | Process health; status ok and mode demo |
| /api/snapshot | Fixed simulated dashboard data |

```bash
curl -fsS http://127.0.0.1:8080/api/health
curl -fsS http://127.0.0.1:8080/api/snapshot
```

Snapshot fields:

| Field | Type / units |
| --- | --- |
| mode | string: demo |
| cpu | number, percent |
| ramUsed, ramTotal | number, GB |
| temperature | number, Celsius |
| disks | array of name, total GB, used GB, health |
| machines | array of name, type, status, cpu percent, ram GB |
| services | array of name, status |
| network | download/upload Mbps, gateway/internet status |
| events | array of time, message, level |

The current API does not include timestamps for freshness, historical samples, service URLs or commands. Future changes should preserve compatibility or version the API. Health does not verify physical server health.
