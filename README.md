# For Aliya 💕 — Shubham's Valentine

A personal "Will you be my Valentine?" page for **Aliya** from **Shubham**. One-page site with a card, Yes/No buttons, confetti, and floating hearts.

## Run locally

Open `index.html` in a browser, or use a simple server:

```bash
# Python
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Then visit **http://localhost:8000**.

---

## Deploy for free (and use a URL with your names)

You can host this for free and get a URL that includes **Shubham** and **Aliya**. No credit card needed.

### Option 1: Netlify (recommended)

1. Push this folder to a GitHub repo (e.g. `shubham-aliya-valentine`).
2. Go to [netlify.com](https://www.netlify.com) → **Sign up** (with GitHub).
3. **Add new site** → **Import an existing project** → choose your repo.
4. Build settings: leave **Build command** empty, set **Publish directory** to `/` (or `.`).
5. Deploy. You’ll get a URL like `random-name-123.netlify.app`.
6. **Domain settings** → **Options** → **Edit site name** → set something like:
   - `shubham-and-aliya`
   - or `aliya-shubham`
   - or `shubham-aliya-valentine`  
   Your live URL will be: **https://shubham-and-aliya.netlify.app** (or whatever you chose).

### Option 2: Vercel

1. Push to GitHub, then go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New** → **Project** → import your repo.
3. Leave framework as **Other**, **Root Directory** as `.`, then Deploy.
4. After deploy: **Settings** → **Domains** → edit the default domain to something like:
   - `shubham-aliya-valentine`
   - or `aliya-and-shubham`  
   URL: **https://shubham-aliya-valentine.vercel.app**.

### Option 3: GitHub Pages

1. Create a repo named something with both names, e.g. `shubham-aliya-valentine` or `aliya-shubham`.
2. Push this project into that repo (e.g. all files in the root, or in a `docs/` or `gh-pages` branch if you use that setup).
3. Repo **Settings** → **Pages** → Source: **Deploy from a branch** → choose branch and folder (e.g. `/ (root)`).
4. Your site will be at: **https://YOUR_GITHUB_USERNAME.github.io/shubham-aliya-valentine/** (replace with your repo name and username).

---

## Custom domain with your names (optional, paid)

If you want a real domain like `shubhamandalia.com` or `aliyaandshubham.com`:

- Buy the domain on [Namecheap](https://www.namecheap.com), [Google Domains](https://domains.google), or [Cloudflare](https://www.cloudflare.com/products/registrar/) (usually ~\$10–15/year).
- In Netlify or Vercel, add the domain in **Domain settings** and follow their DNS instructions.

---

## Music (takes 2 minutes)

The site is ready for a romantic track; you just need one file named **`music.mp3`** in this folder.

**Option A – Piano (best fit)**  
1. Open: **https://filmmusic.io/song/12271-piano-love-story** (or search "Piano Love Story" on filmmusic.io).  
2. Click **Download** → save the MP3.  
3. Rename it to **`music.mp3`** and put it in the same folder as `index.html`.

**Option B – "Love" (romantic piano)**  
1. Open: **https://www.bensound.com/royalty-free-music/track/love**.  
2. Use **Free download** (create a free account if asked).  
3. Save the file as **`music.mp3`** in this project folder.

**Option C – Your own song**  
If you have an MP3 that's special to you both, rename it to **`music.mp3`** and place it here.

Music starts when she taps "Tap anywhere to open" and can be turned on/off with the **Music** button (top-right). If you replace `music.mp3`, the site still works.

**Included track:** *There is Romance* by Kevin MacLeod (incompetech.com), licensed under CC BY 3.0. Slow, poignant romantic piano — perfect for the moment.

---

## Customize

- **Text**: Edit `index.html` (intro, typing lines, reasons, ask, result text). Many lines use Hinglish (Hindi in English words).
- **Colors**: Change the `--*` variables at the top of `styles.css`.
- **Photos**: Add an `<img>` in a card section and style it in `styles.css`.

Enjoy, and happy Valentine’s! 💖
