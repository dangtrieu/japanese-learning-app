# ⚡ QUICK START (30 MIN)

```
japanese-learning-app/
├── 📄 README.md                 # Project overview
├── 🚀 QUICK_START.md           # THIS FILE
├── 📋 SETUP_GUIDE.md           # Detailed setup
├── ✅ DEPLOYMENT_CHECKLIST.md  # Deploy verification
│
├── 📦 package.json             # Dependencies
├── 🔧 tsconfig.json            # TypeScript config
├── 🎨 tailwind.config.js       # Styling
│
├── 📁 components/
│   ├── FlashCard.tsx           # Main card component
│   └── TabSelector.tsx         # Level selector
│
├── 📁 pages/
│   ├── _app.tsx                # Global layout
│   ├── index.tsx               # Main page
│   └── api/
│       ├── vocabulary.ts       # GET random word
│       └── tts.ts              # Text-to-speech
│
├── 📁 lib/
│   └── supabase.ts             # Database client
│
├── 📁 styles/
│   └── globals.css             # All styling + animations
│
├── 📁 scripts/
│   ├── export-local-db.sh      # Export DB script
│   └── import-vocabulary.sql   # SQL schema
│
├── .env.example                # Template
└── vercel.json                 # Deploy config
```

---

## 🏃 RUN IN 5 STEPS

### Step 1: Setup Supabase (5 min)
```bash
# Go to https://supabase.com
# 1. Sign up FREE
# 2. Create new project
# 3. Copy URL + Anon Key
```

### Step 2: Import Database (3 min)
```bash
# Method A: Use web UI
# Supabase Dashboard → SQL Editor → Paste scripts/import-vocabulary.sql

# Method B: Export from local
bash scripts/export-local-db.sh
# Then import CSV in Supabase

# Method C: Direct copy
psql "postgresql://postgres:password@db.xxx.supabase.co:5432/postgres" < scripts/import-vocabulary.sql
```

### Step 3: Setup Local (5 min)
```bash
cd japanese-learning-app

# Copy env template
cp .env.example .env.local

# Edit .env.local with your Supabase credentials
nano .env.local

# Install
npm install

# Run
npm run dev

# Open: http://localhost:3000 ✅
```

### Step 4: Test Locally (5 min)
- [ ] Click N5-N1 tabs
- [ ] See random word
- [ ] Click card to flip
- [ ] Click Next/Prev

### Step 5: Deploy Vercel (5 min)
```bash
# Push to GitHub
git init
git add .
git commit -m "Japanese learning app"
git remote add origin https://github.com/YOUR/japanese-learning-app
git push -u origin main

# Then:
# 1. vercel.com → Import GitHub repo
# 2. Add env variables (copy from .env.local)
# 3. Deploy → Done! 🎉
```

---

## 💨 Super Quick Commands

```bash
# Local development
npm run dev                  # Start dev server
npm run build              # Build for production
npm start                  # Run production build

# Database export
bash scripts/export-local-db.sh

# Deploy
git push                   # Auto-deploy from Vercel
vercel env pull           # Pull env vars
vercel env add VAR value  # Set env var
```

---

## 🎨 FEATURES

✅ Flashcard with flip animation  
✅ 5 levels (N5-N1)  
✅ 3,500+ vocabulary words  
✅ Text-to-speech support  
✅ Fully responsive (mobile/tablet/desktop)  
✅ No cost, no ads  
✅ Deploy on Vercel free  

---

## 📊 DATABASE

```sql
-- 3,505 words total
N5: 785 words  (Beginner)
N4: 915 words  (Elementary)
N3: 874 words  (Intermediate)
N2: 495 words  (Upper)
N1: 436 words  (Advanced)
```

---

## 🔗 SERVICES (ALL FREE)

| Service | What | Free Tier | Cost |
|---------|------|-----------|------|
| **Vercel** | Deploy (Frontend + API) | 5 projects | $0 |
| **Supabase** | Database (PostgreSQL 500MB) | Unlimited | $0 |
| **GitHub** | Git hosting | Public repo | $0 |
| **Domain** | Included *.vercel.app | Yes | $0 |
| **TOTAL** | | | **$0/month** |

---

## 🆘 HELP

| Problem | Solution |
|---------|----------|
| "Cannot find module 'supabase'" | `npm install @supabase/supabase-js` |
| "No data loading" | Check `.env.local` has correct credentials |
| "Page blank" | Check browser console (F12) for errors |
| "Build failed on Vercel" | Run `npm run build` locally to debug |
| "RLS Policy error" | Run scripts/import-vocabulary.sql to add policy |

---

## 📱 RESPONSIVE DESIGN

- **Desktop** (1920px+): Full layout with big cards
- **Tablet** (768-1024px): Optimized grid
- **Mobile** (320-767px): Stacked layout, touch-friendly buttons

---

## ✨ CUSTOMIZATION

Want to add more features? Easy!

```tsx
// Add new component
components/NewFeature.tsx

// Add API route
pages/api/newfeature.ts

// Use database
import { supabase } from '@/lib/supabase'
const { data } = await supabase
  .from('vocabulary')
  .select()
  .eq('level', 'N3')
```

---

## 🎯 NEXT STEPS

After deployment:

1. **Share link** with friends → `https://your-app.vercel.app`
2. **Add more features:**
   - Grammar explanations
   - Sentence examples  
   - Progress tracking
   - Achievements
3. **Custom domain** → Vercel dashboard
4. **Mobile app** → Use Capacitor to convert to native

---

## 📞 RESOURCES

- **Next.js**: https://nextjs.org
- **React**: https://react.dev
- **Supabase**: https://supabase.com/docs
- **Vercel**: https://vercel.com/docs
- **Tailwind**: https://tailwindcss.com

---

## 🎉 YOU'RE DONE!

Your Japanese learning app is now live! 

**Share**: `https://your-app.vercel.app` 🚀

Happy learning! 🇯🇵📚
