# Pon V. Balaganapathy — public site (sample)

A static, mobile-friendly public page with a staff editor. All content is **sample data** until the office confirms it.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: profile, priorities, background, events, statements, contact form |
| `meetings.html` | Schedule of meetings with leaders |
| `news.html` | Statements and announcements |
| `admin.html` | Staff editor for meetings, events, announcements and contact details |

## Content

- `assets/js/content.js` holds the sample content and the browser store.
- Change text there before the first deploy, or use `admin.html` and download a backup.

## Status and open items

- **Admin storage:** `admin.html` saves to the browser only (localStorage). It is not a shared, live system.
- **Access control:** `admin.html` has no sign-in yet. Protect it before go-live (for example Cloudflare Access).
- **Contact form:** a preview only. Messages are not sent until a backend is connected.
- **Placeholders:** office, constituency, priorities, meetings, events, statements and the 2026 result are marked `[PLACEHOLDER]` or `[SAMPLE]`.
- **Verification:** background details come from the 2024 affidavit as supplied and need checking against public records.
- **Family details:** not published, for privacy.

## Hosting

Static files, so it can run on Cloudflare Pages. A shared database (Cloudflare D1) and sign-in are the next step, once agreed.
