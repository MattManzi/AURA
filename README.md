# AURA — Project Design Report


<svg font-family="-apple-system-body, ui-sans-serif, -apple-system, system-ui, &quot;Segoe UI&quot;, Helvetica, &quot;Apple Color Emoji&quot;, Arial, sans-serif, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;" font-weight="400" data-d-component="svg" fill="currentColor" style="color:rgb(13, 13, 13)" viewBox="0 0 340 350" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="65" y="5" width="210" height="45" rx="6" fill="#073344" stroke="#00b8d4"/><text x="170" y="24" fill="#8cecff" font-size="12" font-weight="bold" text-anchor="middle">AURA — FRONTEND</text><text x="170" y="39" fill="#a5d7e3" font-size="10" text-anchor="middle">React · TypeScript · HUD</text><path d="M170 50 V82" stroke="currentColor" opacity=".5" stroke-width="1.5"/><text x="180" y="69" fill="currentColor" font-size="9">HTTPS / WebSocket</text><rect x="65" y="82" width="210" height="45" rx="6" fill="#073344" stroke="#00b8d4"/><text x="170" y="101" fill="#8cecff" font-size="12" font-weight="bold" text-anchor="middle">AURA — BACKEND</text><text x="170" y="116" fill="#a5d7e3" font-size="10" text-anchor="middle">FastAPI · Authentication · REST</text><path d="M170 127 V150 H42 V172 M170 150 H298 V172 M127 150 V172 M212 150 V172" stroke="currentColor" opacity=".5" fill="none" stroke-width="1.5"/><rect x="3" y="172" width="78" height="46" rx="5" fill="#073344" stroke="#198ba4"/><text x="42" y="192" fill="#8cecff" text-anchor="middle" font-size="10" font-weight="bold">Hardware</text><text x="42" y="206" fill="#a5d7e3" text-anchor="middle" font-size="9">Collector</text><path d="M42 218 V240 H170 V260" fill="none" stroke="currentColor" opacity=".35"/><rect x="88" y="172" width="78" height="46" rx="5" fill="#073344" stroke="#198ba4"/><text x="127" y="192" fill="#8cecff" text-anchor="middle" font-size="10" font-weight="bold">Proxmox</text><text x="127" y="206" fill="#a5d7e3" text-anchor="middle" font-size="9">Collector</text><path d="M127 218 V240 H170 V260" fill="none" stroke="currentColor" opacity=".35"/><rect x="173" y="172" width="78" height="46" rx="5" fill="#073344" stroke="#198ba4"/><text x="212" y="192" fill="#8cecff" text-anchor="middle" font-size="10" font-weight="bold">Docker</text><text x="212" y="206" fill="#a5d7e3" text-anchor="middle" font-size="9">Collector</text><path d="M212 218 V240 H170 V260" fill="none" stroke="currentColor" opacity=".35"/><rect x="258" y="172" width="78" height="46" rx="5" fill="#073344" stroke="#198ba4"/><text x="297" y="192" fill="#8cecff" text-anchor="middle" font-size="10" font-weight="bold">Network</text><text x="297" y="206" fill="#a5d7e3" text-anchor="middle" font-size="9">Collector</text><path d="M297 218 V240 H170 V260" fill="none" stroke="currentColor" opacity=".35"/><rect x="65" y="260" width="210" height="38" rx="6" fill="#073344" stroke="#198ba4"/><text x="170" y="283" fill="#8cecff" font-size="11" font-weight="bold" text-anchor="middle">METRICS · EVENTS · STORAGE</text><path d="M170 298 V317" stroke="currentColor" opacity=".5"/><rect x="65" y="317" width="210" height="30" rx="5" fill="none" stroke="#198ba4" stroke-dasharray="4 3"/><text x="170" y="336" fill="currentColor" font-size="11" text-anchor="middle">PROXMOX HOME SERVER</text></svg>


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

---

**AURA — Your infrastructure, under control.**<img width="146" height="150" alt="download" src="https://github.com/user-attachments/assets/1db6067e-832b-43ee-b332-9978b241170f" />
