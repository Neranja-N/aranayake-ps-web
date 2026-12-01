# Aranayake Pradeshiya Sabha — Official Web Portal (`aranayake.ps.gov.lk`)

Modern, high-speed, trilingual (**සිංහල / English / தமிழ்**) static React web portal with a hardened PHP 8.3 + Hostinger MySQL News API built with defense-in-depth SQL injection protection.

## Architecture Overview

- **Frontend (`frontend/`)**: React 19 + TypeScript + Vite + Tailwind CSS v4 (static SPA deployed to Hostinger `public_html/`)
- **Hardened News API (`backend/`)**: Minimal PHP 8.3 REST API using native PDO prepared statements (`ATTR_EMULATE_PREPARES => false`), Argon2id password hashing, HttpOnly SameSite cookies, CSRF verification, rate limiting, and GD image re-encoding (deployed to Hostinger `public_html/api/`)
- **CI/CD (`.github/workflows/`)**: Automated build & deploy to Hostinger via GitHub Actions on push to `main`
- **GitHub Account**: `https://github.com/Neranja-N/aranayake-ps-web`

## Local Development Quick Start

### Required Software (Local Development)
1. **Node.js (v20 or v22 LTS)** — runs React/Vite dev server & production builds (`npm run dev`, `npm run build`)
2. **Git for Windows** — version control & pushing to GitHub (`Neranja-N`)
3. *(Optional, for testing the MySQL News API locally before Hostinger deployment)* **Laragon** or **XAMPP** (includes PHP 8.3 + MariaDB/MySQL)

### Run Frontend Locally
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
*(In local dev without PHP/MySQL running, the Newsroom & `/admin` News Portal gracefully support a built-in Local Demo Preview Mode so you can preview and test everything immediately, and seamlessly switch to the live Hostinger `/api` endpoint in production.)*

## Documentation
- [Hostinger Deployment & GitHub Secrets Guide](docs/HOSTINGER_DEPLOY.md)
- [SQL Injection & Web Security Architecture Checklist](docs/SECURITY_CHECKLIST.md)
