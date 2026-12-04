# TPL 6213 Programming Language Concept — Group Research Report Website

**Selected Stack:** TypeScript Web — Next.js (Model Context Protocol / MCP)  
**Institution:** Faculty of Information Science & Technology, Multimedia University (Trimester 2630)

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Push to GitHub & Deploy on Vercel

1. Initialize a Git repository and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: TPL 6213 TypeScript Next.js MCP research report"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. Log in to [Vercel](https://vercel.com) with your GitHub account.
3. Click **Add New... -> Project**, import your GitHub repository, and click **Deploy** (zero environment variables required for the report website).

## Before Final Submission Checklist

- Update group member names, student IDs, and signatures in `src/app/integrity-references/page.tsx`.
- Update the live Sample Application URL (`CampusVault MCP`) and GitHub repository URL across `src/app/page.tsx`, `src/app/sample-application/page.tsx`, and `src/app/integrity-references/page.tsx`.
- Update the Week 12 audience quiz results in `src/app/short-training/page.tsx` with your actual classroom data.
- Visit `/print` on your deployed Vercel site and press `Ctrl+P` (`Cmd+P` on macOS) -> **Save as PDF** to generate the softcopy PDF required for submission by **14 Jan 2027, 10:00 AM**.
