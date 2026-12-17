npm # Roshani Jadhao: Python Developer Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide icons.

## Edit your content
| File | What to change |
|---|---|
| `src/data/personalInfo.js` | LinkedIn, email, availability badge, about text, education, achievements, form endpoint |
| `src/data/skills.js` | Skill cards |
| `src/data/projects.js` | Curated projects (live GitHub repos load automatically) |
| `public/resume.pdf` | Your resume (**you must add this file**) |
| `public/images/` | Thumbnails and profile photo |

Empty LinkedIn/email are hidden, not shown as broken links. The availability badge stays hidden until you set `availability.show: true`.

## A. Local setup
```bash
# 1. Install Node.js LTS from https://nodejs.org, then check:
node -v && npm -v
# 2. In the project folder:
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # test the production build
```
To recreate from scratch instead: `npm create vite@latest portfolio -- --template react`, then
`npm i framer-motion lucide-react` and `npm i -D tailwindcss @tailwindcss/vite`, and copy `src/`, `public/`, `index.html`, `vite.config.js` over.

## B. Publish to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
# Create an empty repo named "portfolio" on github.com first, then:
git remote add origin https://github.com/jadhavroshani713-sys/portfolio.git
git push -u origin main
```

## C. Deploy on Vercel
1. Sign in at https://vercel.com with GitHub.
2. Add New → Project → import the `portfolio` repo.
3. Framework preset **Vite**, build command `npm run build`, output directory `dist`.
4. Click **Deploy**. Every `git push` redeploys.
5. Custom domain: Project → Settings → Domains → add it and follow the DNS records shown.

CLI alternative: `npm i -g vercel && vercel --prod`.

## Connect the contact form (it is NOT connected by default)
Until you do this, the form validates input and tells the visitor nothing was sent.
1. Create a free form at https://formspree.io (or similar) and copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Paste it into `formEndpoint` in `src/data/personalInfo.js`.
3. Redeploy and send a test message. (EmailJS or a Vercel serverless function also work.)

## Notes
- GitHub repos come from the public GitHub API (unauthenticated, rate-limited; an error state is shown if it fails).
- The contribution graph is an image from ghchart.rshah.org built from your public data. PR and issue cards link to live GitHub searches, so no counts are invented.
- After deploying, add `og:url` and `og:image` to `index.html` for rich link previews.
- Animations respect `prefers-reduced-motion`.
