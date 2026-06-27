# 🇯🇵 Japanese Learning App - JLPT N1-N5

Ứng dụng học tiếng Nhật JLPT từ vựng N1-N5 với flashcard, miễn phí 100%, deploy trên Vercel.

![Tech Stack](https://img.shields.io/badge/Next.js-15-black?style=flat-square) ![React](https://img.shields.io/badge/React-18-blue?style=flat-square) ![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green?style=flat-square)

---

## ✨ Features

✅ **Flashcard Learning** - Thẻ lật để xem nghĩa tiếng Việt  
✅ **5 Levels** - N5 (Sơ cấp) → N1 (Cao cấp)  
✅ **Text-to-Speech** - Nghe phát âm tiếng Nhật  
✅ **Responsive Design** - Chạy trên web, mobile, tablet  
✅ **3,500+ Vocabulary** - Database từ vựng JLPT toàn bộ  
✅ **100% Free** - Không tốn tiền, không quảng cáo  
✅ **Deploy Vercel** - CI/CD tự động

---

## 🚀 Quick Start

### 1️⃣ **Clone & Setup Locally**

```bash
cd japanese-learning-app
npm install
```

### 2️⃣ **Setup Supabase (Database miễn phí)**

**Option A: Tạo project Supabase mới**
1. Vào https://supabase.com → Sign up free
2. Tạo new project
3. Vào SQL Editor, chạy script này:

```sql
-- Create vocabulary table
CREATE TABLE vocabulary (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  japanese TEXT NOT NULL UNIQUE,
  vietnamese TEXT NOT NULL,
  english TEXT,
  level VARCHAR(2) NOT NULL CHECK (level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  source TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_vocabulary_level ON vocabulary(level);
CREATE INDEX idx_vocabulary_japanese ON vocabulary(japanese);

-- Insert sample data (or use your 3,500 words)
INSERT INTO vocabulary (japanese, vietnamese, english, level, source) VALUES
('赤', 'đỏ', 'red', 'N5', 'JLPT'),
('青', 'xanh', 'blue', 'N5', 'JLPT'),
('白', 'trắng', 'white', 'N5', 'JLPT');
```

**Option B: Migrate từ PostgreSQL local**
```bash
# Export từ local
pg_dump -h localhost -U postgres -d tieng_nhat > dump.sql

# Import vào Supabase
psql "postgresql://postgres:password@db.xxx.supabase.co:5432/postgres" < dump.sql
```

### 3️⃣ **Get Supabase Credentials**

Supabase Dashboard → Settings → API → Copy:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 4️⃣ **Setup .env.local**

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 5️⃣ **Run Locally**

```bash
npm run dev
```

Mở http://localhost:3000

---

## 📦 Project Structure

```
japanese-learning-app/
├── components/
│   ├── FlashCard.tsx       # Card component với flip animation
│   └── TabSelector.tsx     # Level selector N1-N5
├── pages/
│   ├── _app.tsx            # Global layout
│   ├── index.tsx           # Main page
│   └── api/
│       ├── vocabulary.ts   # GET random word
│       └── tts.ts          # POST text-to-speech
├── lib/
│   └── supabase.ts         # Database client
├── styles/
│   └── globals.css         # Tailwind + animations
├── public/
├── .env.example
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🎨 Features Breakdown

### Flashcard
- Click để flip → xem nghĩa
- Hiển thị: Kanji, Việt, Romaji
- Smooth 3D animation

### Level Selection
- 5 tabs: N5, N4, N3, N2, N1
- Hiển thị số từ mỗi level
- Color-coded buttons

### Text-to-Speech
- Nghe phát âm tiếng Nhật
- Sử dụng Edge TTS (backend)
- Fallback: Web Speech API

### Navigation
- Next/Prev button
- History tracking
- Responsive controls

---

## 🔊 TTS Setup (Optional)

Để có giọng đọc tốt hơn, setup Python backend:

```bash
# Tạo Python venv
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install edge-tts flask

# Tạo app.py:
```

```python
from flask import Flask, request, send_file
from edge_tts import Communicate
import asyncio
import io

app = Flask(__name__)

@app.route('/tts', methods=['POST'])
async def tts():
    data = request.json
    text = data.get('text')
    
    communicate = Communicate(text, voice="vi-VN-HoaiMyNeural")
    audio_buffer = io.BytesIO()
    
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_buffer.write(chunk["data"])
    
    audio_buffer.seek(0)
    return send_file(audio_buffer, mimetype='audio/mp3')

if __name__ == '__main__':
    app.run(port=5000)
```

Run:
```bash
python app.py
```

Update `.env.local`:
```
PYTHON_SERVER_URL=http://localhost:5000
```

---

## 🌐 Deploy to Vercel FREE

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/japanese-learning-app
git push -u origin main
```

### 2. Deploy
1. Vào https://vercel.com → Sign up
2. Import repo GitHub
3. Thêm environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy → Done! 🎉

Your app: `https://your-app.vercel.app`

---

## 📊 Database Stats

```
Total Words:    3,505
├── N5 (Beginner):      785 words
├── N4 (Elementary):    915 words
├── N3 (Intermediate):  874 words
├── N2 (Upper):         495 words
└── N1 (Advanced):      436 words
```

---

## 💰 Cost Breakdown

| Service | Free Tier | Cost |
|---------|-----------|------|
| Vercel (Frontend + API) | Unlimited | $0 |
| Supabase (Database) | 500MB | $0 |
| Domain | Included | $0 |
| **TOTAL** | | **$0/month** |

---

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Framework**: Next.js 15
- **Styling**: Tailwind CSS 3
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (optional)
- **Deployment**: Vercel
- **TTS**: Edge TTS

---

## 📱 Responsive

- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 767px)

---

## 🎯 Next Steps

- [ ] Add pronunciation guide (romaji)
- [ ] Add grammar explanations
- [ ] Add example sentences
- [ ] Add progress tracking
- [ ] Add achievements/streaks
- [ ] Dark mode toggle
- [ ] Multiple language support

---

## 📝 License

MIT

---

## 👨‍💻 Support

Có vấn đề gì? Tạo issue hoặc message trực tiếp.

**Happy Learning! 🎌**
