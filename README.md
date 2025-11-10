# Battery Guardian — Vercel Download Portal (Next.js + Tailwind)

A minimal, mobile-friendly portal to host **BatteryGuardian.apk** and **BatteryGuardian_Source.zip** on Vercel.

## Deploy (GitHub → Vercel)
1. Create a new GitHub repo and upload this entire folder.
2. Go to vercel.com → New Project → Import GitHub repo.
3. Framework auto-detect: Next.js. Keep defaults and Deploy.
4. Your site will deploy at `*.vercel.app`.

## Add/Update Files
- APK: put at `public/BatteryGuardian.apk` (exact name).
- Source ZIP: `public/BatteryGuardian_Source.zip` (already included if present).
- Commit & push → auto redeploy.

## On the site
- "Download APK" / "Download Source" buttons.
- Click "Get SHA-256" to compute checksum in-browser (may take a bit for large files).

## Notes
- For very large APKs, consider GitHub Releases and link to them to keep the repo small.
- Everything is static; no server, no API, no DB.
