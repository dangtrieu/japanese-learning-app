# 📋 SETUP GUIDE - Hướng Dẫn Chi Tiết

## 🎯 Mục tiêu
Deploy ứng dụng học tiếng Nhật lên Vercel FREE với database Supabase.

---

## ⏱️ Thời gian: ~30 phút

| Step | Time | Task |
|------|------|------|
| 1 | 5 phút | Setup Supabase |
| 2 | 10 phút | Migrate database |
| 3 | 5 phút | Setup local environment |
| 4 | 5 phút | Test locally |
| 5 | 5 phút | Deploy Vercel |

---

## 📍 STEP 1: Setup Supabase (5 phút)

### 1.1 Tạo Account
1. Vào https://supabase.com
2. Click **Sign up** (có thể dùng GitHub)
3. Hoàn thành verification

### 1.2 Tạo Project
1. Dashboard → **New Project**
2. Chọn region gần nhất (Singapore)
3. Set password cho database
4. **Create new project** (chờ ~2 phút)

### 1.3 Lấy Credentials
1. Vào **Settings** → **API**
2. Copy 2 cái này vào notepad:
   - **Project URL** (dòng đầu)
   - **anon public** (dòng thứ 2)

Example:
```
URL: https://your-project.supabase.co
Key: eyJhbGc... (dài dài)
```

---

## 📍 STEP 2: Migrate Database (10 phút)

### Option A: Import SQL trực tiếp (NHANH NHẤT)

1. Supabase Dashboard → **SQL Editor**
2. Click **New Query** → Paste SQL này:

```sql
-- Tạo table
CREATE TABLE IF NOT EXISTS vocabulary (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  japanese TEXT NOT NULL UNIQUE,
  vietnamese TEXT NOT NULL,
  english TEXT,
  level VARCHAR(2) NOT NULL CHECK (level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  source TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tạo index
CREATE INDEX IF NOT EXISTS idx_vocabulary_level ON vocabulary(level);
CREATE INDEX IF NOT EXISTS idx_vocabulary_japanese ON vocabulary(japanese);

-- Insert 3,500 từ (copy từ file dump.sql)
-- Hoặc import từ CSV file
```

3. Click **Run** ✅

### Option B: Import từ PostgreSQL local

```bash
# Step 1: Export từ local DB
pg_dump -h localhost -U postgres -d tieng_nhat -t vocabulary --data-only > dump.sql

# Step 2: Sửa file dump.sql, xoá dòng đầu tiên (PGDMP version)

# Step 3: Import vào Supabase
psql "postgresql://postgres:[PASSWORD]@[PROJECT].supabase.co:5432/postgres" < dump.sql
```

Lấy connection string từ Supabase:
- Settings → Database → Connection string → Pick "URI"

### ✅ Verify Database
Supabase Dashboard → **Table Editor** → Xem `vocabulary` table có data không.

---

## 📍 STEP 3: Setup Local Environment (5 phút)

### 3.1 Copy Environment
```bash
cd /Users/hoangdangtrieu/japanese-learning-app
cp .env.example .env.local
```

### 3.2 Edit .env.local
```bash
# Mở file
nano .env.local
```

Paste vào:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

**Thay** `your-project` và key thực tế.

Save: `Ctrl+X` → `Y` → `Enter`

### 3.3 Install Dependencies
```bash
npm install
```

---

## 📍 STEP 4: Test Locally (5 phút)

```bash
npm run dev
```

Mở: http://localhost:3000

✅ Kiểm tra:
- [ ] Page load được
- [ ] Tab N5-N1 hiện thị (với số từ)
- [ ] Click tab được
- [ ] Flashcard hiện từ
- [ ] Click card flip được
- [ ] Click "Đọc" có âm thanh (hoặc lỗi là bình thường)
- [ ] Next/Prev button hoạt động
- [ ] Responsive trên mobile (F12 → toggle device)

---

## 📍 STEP 5: Deploy Vercel (5 phút)

### 5.1 Push GitHub
```bash
git init
git add .
git commit -m "Initial commit - Japanese learning app"
git remote add origin https://github.com/YOUR_USERNAME/japanese-learning-app
git branch -M main
git push -u origin main
```

### 5.2 Deploy
1. Vào https://vercel.com → Sign in (GitHub)
2. Click **Add New** → **Project**
3. Import repo từ GitHub
4. **Environment Variables** → Add:
   ```
   NEXT_PUBLIC_SUPABASE_URL = (value từ Supabase)
   NEXT_PUBLIC_SUPABASE_ANON_KEY = (value từ Supabase)
   ```
5. Click **Deploy** 🚀

### 5.3 Wait & Check
- Vercel build (~2 phút)
- Deployment complete → URL sẽ hiện

Example: `https://japanese-learning-app.vercel.app`

---

## ✅ Verify Production

```
https://your-app.vercel.app

✅ Check:
- [ ] Page load
- [ ] Data từ Supabase load được
- [ ] Flashcard hiệu động
- [ ] Mobile responsive
```

---

## 🔊 Optional: Setup TTS Voice (Advanced)

Hiện tại app dùng Web Speech API (built-in). Để có giọng đọc tốt hơn:

### Tạo Python Backend trên Railway.app (Free 500 giờ/tháng)

```bash
# 1. Tạo file app.py:
cat > app.py << 'EOF'
from flask import Flask, request, send_file
from edge_tts import Communicate
import asyncio
import io

app = Flask(__name__)

@app.route('/tts', methods=['POST'])
def tts_handler():
    data = request.json
    text = data.get('text')
    
    async def generate_speech():
        communicate = Communicate(text, voice="vi-VN-HoaiMyNeural")
        audio_buffer = io.BytesIO()
        
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_buffer.write(chunk["data"])
        
        audio_buffer.seek(0)
        return audio_buffer
    
    audio = asyncio.run(generate_speech())
    return send_file(audio, mimetype='audio/mp3')

if __name__ == '__main__':
    app.run(port=5000)
EOF

# 2. Tạo requirements.txt
cat > requirements.txt << 'EOF'
Flask==3.0.0
edge-tts==6.1.10
EOF

# 3. Deploy lên Railway
railway link
railway up
```

Update Vercel environment variable:
```
PYTHON_SERVER_URL=https://your-app-railway.up.railway.app
```

---

## 🆘 Troubleshooting

### ❌ "Cannot find module 'next'"
```bash
npm install
```

### ❌ Supabase connection error
1. Kiểm tra URL đúng không (không http:// hoặc https://)
2. Kiểm tra key đúng không
3. Supabase dashboard → Check row policies (RLS)

Enable anonymous access:
```sql
ALTER TABLE vocabulary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous read" ON vocabulary
FOR SELECT USING (true);
```

### ❌ TTS không hoạt động
- Kiểm tra browser support (Chrome, Edge tốt nhất)
- Kiểm tra microphone permission
- Fallback to silent mode

### ❌ Vercel deploy failed
- Kiểm tra environment variables đúng
- `npm run build` locally xem error
- Check logs: Vercel Dashboard → Deployments → Logs

---

## 📞 Support

- Supabase: docs.supabase.com
- Vercel: vercel.com/docs
- Next.js: nextjs.org/docs

---

## 🎉 Done!

Bạn đã có ứng dụng học tiếng Nhật FREE trên web! 

**App link:** https://japanese-learning-app.vercel.app (or your custom URL)

**Chia sẻ bạn bè:** Họ có thể dùng ngay mà không cần setup gì! 🚀
