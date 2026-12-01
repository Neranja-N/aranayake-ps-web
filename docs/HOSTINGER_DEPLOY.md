# Hostinger Deployment & GitHub Actions Setup Guide (`aranayake.ps.gov.lk`)

## 1. Link Local Project to GitHub (`Neranja-N`)

1. Create a new repository on GitHub under your account (`https://github.com/Neranja-N`):
   - Recommended name: `aranayake-ps-web` (Private or Public).
2. Inside `C:\Users\Neranjan Madusanka\Desktop\aranayake_new_web`, run:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial architecture and React redesign for aranayake.ps.gov.lk"
   git remote add origin https://github.com/Neranja-N/aranayake-ps-web.git
   git push -u origin main
   ```

## 2. Configure Hostinger MySQL Database (Zero-SQLi Least Privilege)

1. Log into **Hostinger hPanel → Databases → Management**.
2. Create a clean new database (e.g., `u337087169_aranayake_news`) and a dedicated MySQL user.
3. Open **phpMyAdmin** and import `backend/database/schema.sql`.
4. **Hardening Step:** After importing the tables, restrict the API's MySQL user permissions to ONLY `SELECT`, `INSERT`, `UPDATE`, `DELETE` (remove `DROP`, `ALTER`, `CREATE`, `FILE`).
5. Create the initial staff admin account via Hostinger SSH (or phpMyAdmin using a PHP Argon2id/Bcrypt hash generated with `php -r "echo password_hash('YourStrongPass!123', PASSWORD_ARGON2ID);"`).

## 3. Place `.env` Safely OUTSIDE `public_html`

1. In Hostinger File Manager, navigate to `/home/<account>/domains/aranayake.ps.gov.lk/` (one level **above** `public_html`).
2. Create `.env` using `backend/.env.example` as your template and fill in your MySQL credentials and a 64-character random `JWT_SECRET`.
3. Never commit `.env` to GitHub.

## 4. Configure GitHub Secrets for Auto-Deployment

In your GitHub repository → **Settings → Secrets and variables → Actions**, add:
- `HOSTINGER_FTP_SERVER` (e.g., `ftp.aranayake.ps.gov.lk` or Hostinger IP from hPanel → Files → FTP Accounts)
- `HOSTINGER_FTP_USERNAME`
- `HOSTINGER_FTP_PASSWORD`

Every push to `main` will automatically build the optimized static React app and deploy both the frontend (`public_html/`) and hardened API (`public_html/api/`) over encrypted FTPS.
