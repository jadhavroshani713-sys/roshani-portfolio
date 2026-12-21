npm # Roshani Jadhao: Python Developer Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide icons.

## Edit your content
| File | What to change |
|---|---|
| `src/data/personalInfo.js` | LinkedIn, email, availability badge, about text, education, achievements |
| `src/data/skills.js` | Skill cards |
| `src/data/projects.js` | Featured projects, screenshots, and verified demo links |
| `public/resume.pdf` | Professional, ATS-friendly resume PDF |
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

## Configure contact form delivery
The form submits to the Vercel serverless function in `api/contact.js`, which sends mail through Resend. The API key is read only by the server; it is never bundled into frontend code.
1. Create a Resend account and verify a sender domain.
2. In Vercel **Project → Settings → Environment Variables**, set `RESEND_API_KEY`, `CONTACT_EMAIL` (the recipient), and `CONTACT_FROM` (a sender address on the verified domain).
3. Redeploy and submit a test message from the live site. The form only shows success when Resend accepts the request; failures are reported with a direct email fallback.
4. For local function testing, use `vercel dev` with the same variables stored in an ignored local environment file. Do not commit credentials.

## Notes
- Project thumbnails are screenshots of the linked public demos.
- After deploying, add `og:url` and `og:image` to `index.html` for rich link previews.
- Animations respect `prefers-reduced-motion`.
