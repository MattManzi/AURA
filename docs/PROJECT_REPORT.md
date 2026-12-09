> Historical planning document. Proposed technologies, features and security controls are not necessarily implemented. See the [README](../README.md) for current status.

# AURA — Project Design Report


**Version:** 0.1.0  
**Status:** Planning & Design  
**Project owner:** Mattia Manzi  
**Date:** 2026-12-09

## 1. Project Overview

AURA is a self-hosted web dashboard designed to provide a centralized control and monitoring interface for a home server infrastructure.

The project combines infrastructure monitoring, virtualization management, network visibility, service discovery and system security within a modern, futuristic user interface.

AURA takes functional inspiration from Homepage while aiming to provide a more personalized and integrated experience.

## 2. Project Objectives

- Centralize access to self-hosted applications.
- Monitor hardware health and resource utilization.
- Monitor virtual machines and containers.
- Provide network visibility.
- Centralize system events and notifications.
- Reduce the need to access multiple administration interfaces.
- Maintain low resource consumption.
- Ensure modularity, security and maintainability.
- Operate independently of external cloud services.

## 3. Initial Infrastructure

The initial development and deployment target is a single-node Proxmox home server.

- CPU: Intel Core i7-4790
- RAM: 12 GB DDR3
- Primary storage: Samsung SSD 1 TB
- Additional storage: HDD 1 TB and HDD 1.5 TB
- Hypervisor: Proxmox VE
- Architecture: x86-64

The software must remain hardware-independent to support future infrastructure upgrades.

## 4. Functional Requirements

### Command Center

Provide an immediate overview of infrastructure health, resource utilization, active services and recent events.

### Hardware Monitoring

Monitor CPU utilization, frequency, temperature, memory consumption, system load, uptime and hardware health indicators.

### Storage

Monitor disk utilization, available capacity, SMART health, temperatures and read/write activity.

### Virtualization

Integrate with the Proxmox API to retrieve virtual machine and LXC container status, resource utilization and availability.

### Containers

Provide visibility into Docker containers, including operational status, CPU utilization, memory usage and network activity.

### Network

Monitor network interfaces, upload/download traffic, gateway availability, latency and network connectivity.

### Services

Provide a configurable application launcher with service icons, URLs, availability indicators and logical categories.

### Security

Display relevant authentication events, firewall status, failed login attempts and security notifications.

### System Events

Provide a chronological feed of infrastructure events, backup results, service failures and system alerts.

## 5. User Interface

AURA will feature a futuristic HUD-inspired interface characterized by:

- Deep navy backgrounds.
- Electric cyan accents.
- Modular dashboard panels.
- Real-time charts and status indicators.
- Responsive desktop and mobile layouts.
- Consistent typography and iconography.
- Minimal, non-intrusive animations.
- Accessible and readable information hierarchy.

## 6. Proposed Software Architecture

AURA will adopt a modular client-server architecture consisting of:

- Web frontend.
- Backend REST API.
- Infrastructure integration modules.
- Metrics and event collectors.
- Configuration and persistence layer.
- Authentication and authorization layer.

The frontend must never directly expose infrastructure credentials.

## 7. Security Requirements

- Local-first deployment.
- Authenticated access.
- Least-privilege infrastructure integrations.
- Read-only monitoring by default.
- Server-side secret management.
- No credentials committed to the repository.
- Audit logging for administrative operations.
- Secure remote access through a VPN or equivalent protected mechanism.

## 8. Initial Scope

The first release will focus on monitoring and service discovery.

Artificial intelligence, voice interaction, home automation and autonomous infrastructure management are explicitly outside the initial scope.

## 9. Development Roadmap

- v0.1: User interface and application foundation.
- v0.2: Hardware and Proxmox integration.
- v0.3: Storage, containers and service discovery.
- v0.4: Network monitoring.
- v0.5: Security and centralized events.
- v0.6: Backup monitoring and notifications.
- v1.0: Stable, documented and deployable release.

## 10. Success Criteria

AURA must provide a reliable, lightweight and secure overview of the home server infrastructure, allowing the administrator to identify operational problems and access essential services from a single interface.

The application should remain usable even when individual integrations become unavailable.

## 11. Deployment architecture (proposed)

AURA will run as an always-on self-hosted application using Docker Compose inside a Debian Linux VM on Proxmox VE, not directly on the hypervisor.

```mermaid
flowchart TD
    U[Browser via LAN or VPN] --> W[aura-web: Caddy and React]
    W --> A[aura-api: FastAPI]
    A --> D[(SQLite persistent volume)]
    A --> P[Proxmox API - read-only token]
    A --> M[Restricted host metrics collector]
    A --> C[Restricted Docker metrics integration]
```

| Layer | Proposed technology |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Apache ECharts |
| Backend | Python, FastAPI |
| Data | SQLite, persistent volume, bounded metric retention |
| Delivery | Docker Compose, Caddy, multi-stage builds |

Initial VM allocation: 2 vCPU, 2 GiB RAM and 20 GiB virtual disk, subject to measurement.

Security and operations:
- Expose only the authenticated web entry point over LAN or VPN, with TLS.
- Keep the backend internal and use non-root application containers.
- Use least-privilege Proxmox API tokens and narrowly scoped metrics integrations; do not mount the unrestricted Docker socket.
- Physical host temperatures, SMART and disk metrics require host-level sources, not container-local psutil readings.
- Clearly label unavailable and stale metrics.
- Persist settings and database across container recreation; document backup and restore.
- Use health checks, restart policies and controlled versioned deployments.

First milestone: initialize frontend/backend, build the HUD with labeled demo data, add Dockerfiles and Compose configuration, implement authentication and health endpoints, connect the read-only Proxmox API, deploy and measure resource usage. No AI or voice functionality.

---

**AURA — Your infrastructure, under control.**<img width="146" height="150" alt="download" src="https://github.com/user-attachments/assets/1db6067e-832b-43ee-b332-9978b241170f" />
