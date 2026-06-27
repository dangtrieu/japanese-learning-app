# ✅ DEPLOYMENT CHECKLIST

## Pre-Deployment

- [ ] Repository created locally
- [ ] `npm install` successful
- [ ] `.env.local` configured with Supabase credentials
- [ ] `npm run dev` works locally (http://localhost:3000)
- [ ] All buttons responsive
- [ ] Flashcard flip animation smooth
- [ ] Data loads from Supabase

## Database Setup

- [ ] Supabase account created
- [ ] Project deployed
- [ ] `vocabulary` table created
- [ ] Vocabulary data imported (3,500+ words)
- [ ] Row Level Security (RLS) enabled
- [ ] Anonymous read policy added
- [ ] Indexes created for performance
- [ ] Test query: `SELECT COUNT(*) FROM vocabulary` = 3,505

## Local Testing

- [ ] `npm run build` successful (no errors)
- [ ] Production build works: `npm start`
- [ ] All pages load
- [ ] API endpoints respond
- [ ] Database queries return data
- [ ] Responsive design on mobile (F12 toggle)
- [ ] Tablet view looks good
- [ ] Desktop view optimized

## GitHub Setup

- [ ] Repository initialized: `git init`
- [ ] Added all files: `git add .`
- [ ] First commit: `git commit -m "Initial commit"`
- [ ] Remote added: `git remote add origin https://github.com/...`
- [ ] Pushed to main: `git push -u origin main`
- [ ] Repository public (for Vercel)

## Vercel Deployment

- [ ] Vercel account created
- [ ] GitHub connected
- [ ] Repository imported
- [ ] Build settings correct:
  - Framework: Next.js
  - Build command: `next build`
  - Output directory: `.next`
- [ ] Environment variables added:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Deployment started
- [ ] Build successful
- [ ] No deployment errors

## Production Testing

- [ ] App loads at vercel URL
- [ ] Level tabs visible (N5-N1)
- [ ] Statistics correct (total words shown)
- [ ] Flashcard displays correctly
- [ ] Flip animation works
- [ ] Next/Prev navigation works
- [ ] Data loads from Supabase (not error message)
- [ ] Mobile responsive
- [ ] No console errors (F12 → Console)
- [ ] Network requests successful (F12 → Network)

## Post-Deployment

- [ ] Share URL with others
- [ ] Test on different browsers:
  - [ ] Chrome
  - [ ] Safari
  - [ ] Firefox
  - [ ] Mobile browsers
- [ ] Verify on different devices:
  - [ ] Desktop
  - [ ] Tablet
  - [ ] Mobile
- [ ] Check Vercel analytics
- [ ] Monitor Supabase usage

## Monitoring

- [ ] Set up Vercel analytics
- [ ] Check Supabase database stats:
  - [ ] Row count: 3,505
  - [ ] Storage: < 500MB
  - [ ] No errors in logs
- [ ] Monitor API response times
- [ ] Check for crashes

## Maintenance

- [ ] Weekly: Check Vercel deployments
- [ ] Monthly: Review database usage
- [ ] As needed: Update vocabulary data
- [ ] When issues found: Debug & redeploy

## Optional Features

- [ ] Add authentication (Supabase Auth)
- [ ] Add progress tracking
- [ ] Add achievements/streaks
- [ ] Add example sentences
- [ ] Add grammar explanations
- [ ] Add pronunciation guide (romaji)
- [ ] Dark mode toggle
- [ ] Multiple language support

## Documentation

- [ ] README.md complete
- [ ] SETUP_GUIDE.md comprehensive
- [ ] Comments in code
- [ ] API documentation
- [ ] Database schema documented

## Troubleshooting

If something goes wrong:

1. **Check logs:**
   - Vercel Dashboard → Deployments → Logs
   - Browser Console (F12)
   - Network tab (F12 → Network)

2. **Common issues:**
   - Supabase URL/Key wrong → Fix in `.env.local` and Vercel env vars
   - RLS Policy missing → Add anonymous read policy
   - Data not loading → Check Supabase connection in browser console
   - Build failure → Run `npm run build` locally to see error

3. **Revert deployment:**
   - Vercel Dashboard → Deployments → Rollback to previous version

---

## 🎉 SUCCESS CRITERIA

- ✅ App live at vercel.app
- ✅ All buttons responsive
- ✅ Data loads from Supabase
- ✅ No console errors
- ✅ Mobile responsive
- ✅ Works on major browsers
- ✅ Zero cost (all free tiers)
- ✅ Can share link with anyone

---

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
- React Docs: https://react.dev

Good luck! 🚀
