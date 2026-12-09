# Roadmap

[Home](../README.md)

| Milestone | Scope | Status |
| --- | --- | --- |
| 0.1 | Modular HUD, demo API, Docker Compose, documentation | Code published; build/runtime tests pending |
| 0.2 | Authentication, protected access, read-only Proxmox API and host telemetry | Planned |
| 0.3 | Real storage, container monitoring and configurable service launcher | Planned |
| 0.4 | Network monitoring and historical trends | Planned |
| 0.5 | Security events and centralized logs | Planned |
| 0.6 | Backup monitoring and notifications | Planned |
| 1.0 | Stable, tested and documented release | Planned |

## Next acceptance criteria

- Clean build and successful startup on a development machine and Debian VM.
- Health and snapshot endpoints respond correctly.
- Dashboard renders on desktop/mobile and layout changes persist.
- API failure is clearly reported.
- Measured idle/load resource use on target hardware.
- Authentication and TLS before exposing the service beyond loopback.

No AI, voice control or autonomous management is in the current scope. Roadmap is provisional; no delivery dates are committed.
