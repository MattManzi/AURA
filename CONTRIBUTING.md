# Contributing to AURA

[Home](README.md)

Use a feature branch for code changes. Keep commits focused and update documentation alongside behavior.

```bash
git clone https://github.com/MattManzi/AURA.git
cd AURA
git switch -c feature/my-module
docker compose up -d --build
```

For frontend development outside Docker, install Node.js 22 and run npm install and npm run build in frontend/. The Vite dev server alone does not proxy the API; use the Compose stack for integrated testing. Backend development requires Python 3.12 and requirements.txt; run uvicorn main:app from backend/ in an isolated virtual environment.

Before opening a pull request, test the Docker build, health endpoint, module customization, responsive layout and API failure handling. Include screenshots for UI changes when possible. Automated CI and dependency lockfiles are still pending. Never add real host configuration, credentials or sensitive logs to a public pull request.
