# Abenezer Tamene — Portfolio

Next.js 15 + TypeScript + Tailwind portfolio for Ethio Telecom enterprise work (Travel eSIM, CYON, Attendance, PPPoE).

## Local development

```bash
cd PersonalPortfolioNext
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push `PersonalPortfolioNext` to GitHub (or import the folder as the project root).
2. In [Vercel](https://vercel.com/new): **Add New Project** → import the repo.
3. Set **Root Directory** to `PersonalPortfolioNext` if the repo contains other folders.
4. Framework preset: **Next.js** (auto-detected). Leave build settings default:
   - Build Command: `next build`
   - Output: Next.js default
5. Deploy. Connect domain `www.abenezertamene.com` under Project → Settings → Domains.

No environment variables are required for this static/content portfolio.

## Before go-live checklist

- [ ] Replace `/public/files/abenezer.pdf` with the updated 2026 CV PDF
- [x] Project screenshots: Travel eSIM, teleSIM, Attendance, PPPoE
- [x] Live URLs: travel-esim.ethiotelecom.et, telesim.ethiotelecom.et, attendance.ethiotelecom.et
- [ ] Confirm GitHub repo links (enterprise repos may stay private — profile URL is fine)
- [x] Add CYON production URL: https://telesim.ethiotelecom.et/
