# User guide

[Home](../README.md)

AURA opens on Dashboard. Hardware, Services and Operations navigation filters the visible groups. On desktop hardware is on the left, services on the right and operations below; smaller displays stack the groups.

| Panel | Information shown |
| --- | --- |
| Hardware & resources | Simulated CPU, RAM usage and CPU temperature |
| Storage | Example physical drive capacity, used/free GB and health |
| Network | Simulated RX/TX and gateway/internet status |
| Virtualization | Example VM/LXC status, CPU and RAM |
| Service launcher | Example service tiles; URLs not implemented |
| Containers | Not connected placeholder |
| Events | Example system events |
| Security | Firewall, authentication and backup placeholders |

## Customize your layout

Select Customize or Edit modules. Drag panels within the same group, or use the arrow controls to reorder. Select × to hide a panel. The module library lists hidden modules; select one to restore it. Reset layout restores the defaults. Select Done to exit.

Layout is stored in this browser under localStorage key aura.layout.v1; it is not synchronized to other devices. Group placement is fixed; resizing and moving between groups are not implemented. Arrow movement across group boundaries may not visibly change the order; use same-group drag and drop instead.

## Status indicators

DEMO MODE means all readings are synthetic. API UNAVAILABLE means polling failed; any retained readings are stale. A green indicator in a demo card does not prove that the real server is healthy. There are no VM power controls, actual service links or AI commands in this release.
