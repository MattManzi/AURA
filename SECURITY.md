# Security policy

[Home](README.md)

AURA 0.1.0 is a demo prototype, not a production-ready monitoring system. It has no application authentication or TLS configuration. Keep AURA_BIND=127.0.0.1 and access remotely through authenticated SSH forwarding. Do not expose it to untrusted networks or the internet.

Current controls: internal API port, non-root backend, read-only backend filesystem, dropped backend capabilities and no-new-privileges. These are not a complete security boundary.

Future integrations must use scoped read-only credentials, verified TLS, restricted networks, secret management and audit logging. Never mount an unrestricted Docker socket or grant broad host access. No secrets in Git.

For a suspected vulnerability, contact the repository owner privately; use GitHub private vulnerability reporting if enabled. Do not publish exploit details, credentials or infrastructure identifiers in a public issue. Include affected commit, reproduction steps and impact. No formal response-time commitment exists.
