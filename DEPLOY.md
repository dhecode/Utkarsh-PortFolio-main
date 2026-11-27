# 🚀 Utkarsh Portfolio — Deploy Guide

## Project Location
`C:\Users\lenovo\.gemini\antigravity\scratch\utkarsh-portfolio`

## Option 1: Deploy to Vercel (Recommended — 2 minutes)

### Step 1: Install Vercel CLI (if not installed)
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
cd C:\Users\lenovo\.gemini\antigravity\scratch\utkarsh-portfolio
vercel --prod
```
Follow the prompts:
- Link to existing project? → **No** (create new)
- Project name: `utkarsh-portfolio` (or any name you like)
- Directory: `.` (current dir)

Your portfolio will be live at `https://utkarsh-portfolio-xxxx.vercel.app` instantly!

## Option 2: GitHub → Vercel (Best for future updates)

1. Create a new repo on GitHub (e.g. `dhecode/portfolio-v2`)
2. Push this project:
```bash
cd C:\Users\lenovo\.gemini\antigravity\scratch\utkarsh-portfolio
git init
git add .
git commit -m "🚀 World-class portfolio v1"
git remote add origin https://github.com/dhecode/portfolio-v2.git
git push -u origin main
```
3. Go to [vercel.com](https://vercel.com) → Import from GitHub → Select repo → Deploy

Future updates: just push to GitHub and Vercel auto-deploys! ✨

## Option 3: Local Preview
```bash
cd C:\Users\lenovo\.gemini\antigravity\scratch\utkarsh-portfolio
npm run dev
```
Open: http://localhost:3000

## Customizations to make it even MORE yours:
1. **Photo**: Update `avatar` URL in `src/data/portfolio.ts` with your LinkedIn photo URL
2. **Email**: Update `email` field in the same file
3. **Resume**: Replace `resume: "#"` with your Google Drive / PDF link
4. **Projects**: Add more projects to the `projects` array
