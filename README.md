# US Visit – Connections & Queries Form

Email via [Brevo](https://www.brevo.com). Free hosting on [Vercel](https://vercel.com).

---

## Host free on Vercel (recommended, ~10 min)

Your project is already linked to Vercel (`clevercruit-6700s-projects/form`).

### Step 1 — Push code to GitHub

```bash
cd /Users/mindmap/Downloads/form
git init
git add .
git commit -m "US visit form with Brevo"
```

Create a new repo on [github.com/new](https://github.com/new), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/us-visit-form.git
git branch -M main
git push -u origin main
```

### Step 2 — Import on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**
2. Import your GitHub repo
3. Framework: **Vite** (auto-detected)
4. **Do not** change build settings (`npm run build`, output `dist`)

### Step 3 — Environment variables

Before deploying, add these under **Environment Variables** → **Production**:

| Name | Value |
|------|--------|
| `BREVO_API_KEY` | your Brevo key from [app.brevo.com](https://app.brevo.com) → SMTP & API |
| `BREVO_SENDER_EMAIL` | `visitusquery@gmail.com` (verified in Brevo) |
| `BREVO_SENDER_NAME` | `Visit Us Query` |
| `RECIPIENT_EMAIL` | inbox that receives submissions |

Click **Deploy**.

### Step 4 — Live URL

After build (~1–2 min), you get a URL like:

`https://form-xxxxx.vercel.app`

Share that link. Form submissions email `RECIPIENT_EMAIL`.

### Redeploy after changes

```bash
git add .
git commit -m "Update form"
git push
```

Vercel redeploys automatically.

---

## Deploy from terminal (no GitHub)

If Vercel CLI is installed and you are logged in:

```bash
cd /Users/mindmap/Downloads/form
npx vercel --prod
```

Add env vars in [vercel.com](https://vercel.com) → your project → **Settings** → **Environment Variables**, then redeploy.

---

## Other free hosts

| Platform | Works with Brevo API? | Notes |
|----------|----------------------|--------|
| **Vercel** | Yes | Best fit; `api/submit` included |
| **Netlify** | Yes | Move `api/submit.js` to `netlify/functions/` |
| **Cloudflare Pages** | Needs Workers | More setup |

Stick with **Vercel** for this project.

---

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. Uses `.env` in project root (never commit `.env`).

---

## Checklist before go-live

- [ ] `visitusquery@gmail.com` verified in Brevo → **Senders**
- [ ] All 4 env vars set on Vercel
- [ ] Test submit on live URL
- [ ] Check `RECIPIENT_EMAIL` inbox (and spam)
