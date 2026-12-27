# Easy Fly

Website and admin panel for Easy Fly, a travel agency in Dhaka. Live at https://easyflybd.com

Umrah, visas, air tickets and tours, in English and Bangla. Built by [ScaleB](https://scalebbd.com/).

## Run it

Needs Node.js 18 or newer. There is nothing to install.

```
node app.js
```

Open http://localhost:3000. The admin panel is at `/admin`. The first time, it asks for the code in `data/setup-code.txt` and lets you choose a password.

## Test it

```
node test.js
```

## Files

| File | What it does |
|---|---|
| `app.js` | Server, routes and admin actions |
| `views.js` | Page templates and the English and Bangla wording |
| `guide.js` | Longer page content: photos, steps, checklists and questions |
| `store.js` | Saves content, the admin password and logins |
| `seed.js` | Starting content for a new install |
| `public/` | Styles, scripts and logo |
| `data/` | Created on first run: content, uploads and password. Not in Git. |

## Settings

Optional environment variables: `PORT`, `DATA_DIR` and `SITE_HOST` (default `easyflybd.com`).

## Update the live site

Upload only the changed code files, then restart the Node.js app in cPanel. Never replace the live `data/` folder.
