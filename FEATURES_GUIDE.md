# 📚 FEATURES GUIDE - Sổ Ghi Nhớ + Ôn Tập

## ✨ NEW FEATURES ADDED

### 1. **Bookmark / Lưu Từ (🤍 Nút Lưu)**

Khi đang học, nếu bạn gặp từ khó nhớ:

```
┌─────────────────────────────────────┐
│                                     │
│      日本 (Kanji lớn)               │
│                                     │
│  [🔊 Đọc] [← Xem Nghĩa →] [🤍 Lưu]  │
│                                     │
└─────────────────────────────────────┘
```

**Nhấn nút `🤍 Lưu từ`:**
- ✅ Từ được lưu vào **Sổ Ghi Nhớ**
- ✅ Nút thay đổi thành **❤️ Đã lưu**
- ✅ Dữ liệu lưu ở **localStorage** (không mất khi refresh)

---

### 2. **Review Page / Ôn Tập (📚 Tab Ôn Tập)**

Truy cập trang ôn tập để xem tất cả từ đã lưu:

```
┌─────────────────────────────────────┐
│  [📖 Học]  [📚 Ôn Tập]             │
│         (Nhấn tab này)              │
└─────────────────────────────────────┘
```

Trên trang Ôn Tập bạn sẽ thấy:

#### **📊 Thống Kê**
```
┌─────────────────────────────┐
│  Từ đã lưu: 15              │
│  Lần ôn tập: 42             │
│  Trung bình: 2.8 lần/từ     │
└─────────────────────────────┘
```

#### **🔍 Lọc Theo Cấp Độ**
```
[Tất cả (15)] [N5 (3)] [N4 (5)] [N3 (7)]
```

#### **📝 Danh Sách Từ Lưu**
```
┌──────────────────────────────┐
│  日本                        │
│  Nhật Bản                    │
│  Japanese country            │
│  Level: N4 | Ôn: 3 lần       │
│  ❌ Xoá                       │
└──────────────────────────────┘
```

---

## 🎯 HOW TO USE

### **Scenario 1: Học từ → Gặp từ khó → Lưu**

```
1. Nhấn tab N3
   ↓
2. Xem từ: 関係 (quan hệ)
   ↓
3. Nhấn card xem nghĩa
   ↓
4. Nhấn 🤍 Lưu từ
   ↓
5. Nút thay đổi ❤️ Đã lưu
   ↓
6. Nhấn Next → tiếp tục học
```

### **Scenario 2: Ôn Tập Những Từ Khó**

```
1. Nhấn 📚 Ôn Tập tab
   ↓
2. Xem danh sách 15 từ đã lưu
   ↓
3. Lọc: Chọn [N3 (7)] để xem chỉ N3
   ↓
4. Xem thống kê: 42 lần ôn
   ↓
5. Nhấn ❌ Xoá nếu đã nhớ được
   ↓
6. Tải danh sách: 📥 Tải danh sách
```

---

## 💾 LOCAL STORAGE

Data được lưu ở **browser's localStorage**:

```javascript
// Tự động lưu khi bạn nhấn 🤍 Lưu từ
localStorage.setItem('japanese_learning_bookmarks', JSON.stringify([
  {
    japanese: "関係",
    vietnamese: "quan hệ",
    english: "relationship",
    level: "N3",
    bookmarkedAt: "2026-06-27T10:30:00Z",
    reviewCount: 3,
    lastReviewedAt: "2026-06-27T14:00:00Z"
  },
  // ... more words
]))
```

**Ưu điểm:**
- ✅ Không mất dữ liệu khi refresh page
- ✅ Không cần backend
- ✅ Nhanh
- ✅ Private (chỉ lưu trên máy của bạn)

**Hạn chế:**
- ⚠️ Nếu xoá browser data → mất hết
- ⚠️ Không đồng bộ giữa devices

---

## 📈 TRACKING FEATURES

### **Review Count (Lần Ôn Tập)**

Mỗi lần bạn xem lại từ trong Review page:
- Hệ thống **tự động tăng counter**
- Hiển thị: "Ôn: 3 lần"
- Theo dõi ngày cuối cùng ôn

### **Statistics (Thống Kê)**

```
Total Bookmarks:    15 từ
Total Reviews:      42 lần
Average:            2.8 lần/từ
By Level:
  - N5: 3 từ
  - N4: 5 từ
  - N3: 7 từ
```

---

## 🎨 UI COMPONENTS

### **New Components Created**

1. **ReviewPage.tsx**
   - Trang ôn tập
   - Hiển thị danh sách từ lưu
   - Lọc theo cấp độ
   - Thống kê

### **Updated Components**

1. **FlashCard.tsx**
   - Thêm nút 🤍 Lưu từ
   - Hiển thị trạng thái bookmark (❤️/🤍)

2. **pages/index.tsx**
   - Thêm navigation: 📖 Học | 📚 Ôn Tập
   - Chuyển đổi giữa 2 page

### **New Library**

1. **lib/storage.ts**
   - localStorage management
   - bookmark functions
   - statistics tracking

---

## 🔧 TECHNICAL DETAILS

### **Storage Functions**

```typescript
// Get all bookmarks
getBookmarkedWords(): BookmarkedWord[]

// Add bookmark
addBookmark(word): BookmarkedWord

// Remove bookmark
removeBookmark(japanese): void

// Check if bookmarked
isBookmarked(japanese): boolean

// Update review count
updateReviewCount(japanese): void

// Get statistics
getBookmarkStats()
```

### **Data Structure**

```typescript
interface BookmarkedWord {
  id: number
  japanese: string
  vietnamese: string
  english: string
  level: string
  bookmarkedAt: string          // When bookmarked
  reviewCount: number            // How many times reviewed
  lastReviewedAt?: string        // Last review date
}
```

---

## 📥 EXPORT FEATURE

Trên trang Ôn Tập, bạn có thể:

**📥 Tải danh sách:**
- Export danh sách từ lưu thành **file .txt**
- Format: `kanji\tvietnamese\tenglish`
- Có thể import vào Anki hoặc ứng dụng khác

Example file:
```
関係	quan hệ	relationship
重要	quan trọng	important
日本	Nhật Bản	Japan
```

---

## 🎯 USE CASES

### **Use Case 1: Định kỳ ôn tập**

```
Thứ 2: Học 20 từ N3 → Lưu 5 từ khó
Thứ 3: Học 20 từ N4 → Lưu 3 từ khó
Thứ 4: Vào 📚 Ôn Tập → Review 8 từ
Thứ 5: Học tiếp...
```

### **Use Case 2: Chuẩn bị thi**

```
1 tháng trước thi:
  - Học từ từng level
  - Lưu những từ không chắc
  
2 tuần trước:
  - Chỉ ôn tập từ lưu
  - Tập trung N2/N1
  
1 tuần trước:
  - Review mỗi ngày 10-15 từ lưu
```

### **Use Case 3: Tracking Progress**

```
Dashboard (Review page):
- Xem tổng cộng ôn bao nhiêu lần
- Kiểm tra từ nào ôn ít nhất
- Xoá từ đã nhớ rõ
```

---

## 💡 TIPS & TRICKS

### **Tip 1: Smart Bookmarking**
- Chỉ lưu những từ bạn thực sự không chắc
- Xoá đi khi đã nhớ rõ
- Tập trung ôn những từ khó

### **Tip 2: Daily Review**
- Mỗi ngày review 10-15 từ lưu
- Ôn những từ ít được review nhất
- Theo dõi tiến bộ qua statistics

### **Tip 3: Level-Based Learning**
- Lưu ít từ N5 (dễ)
- Lưu nhiều từ N2/N1 (khó)
- Lọc theo level khi ôn

### **Tip 4: Export for Backup**
- Thường xuyên tải danh sách
- Backup trên Google Drive
- Có thể import vào Anki sau

---

## 🐛 TROUBLESHOOTING

**Q: Bookmark không lưu được?**
A: Kiểm tra browser có bật localStorage không.
```javascript
// Console test
localStorage.setItem('test', 'value')
localStorage.getItem('test')
```

**Q: Data bị xoá khi refresh?**
A: localStorage được bảo toàn khi refresh.
Nếu xoá: Kiểm tra nếu Clear browser cache.

**Q: Muốn export data?**
A: Dùng nút "📥 Tải danh sách" trên Review page.

**Q: Xoá nhầm từ?**
A: Không có undo. Quay lại Learn page, nhấn 🤍 Lưu từ lại.

---

## 🎉 SUMMARY

### **Tính năng mới:**
✅ Bookmark/Lưu từ khó (🤍 button)  
✅ Review page/Ôn tập (📚 tab)  
✅ Tracking lần ôn tập  
✅ Lọc theo cấp độ  
✅ Thống kê chi tiết  
✅ Export danh sách  

### **Data storage:**
✅ Local browser storage  
✅ Tự động lưu  
✅ Không cần backend  

### **Next step:**
1. Reload browser (Ctrl+R)
2. Bắt đầu học
3. Lưu những từ khó (🤍)
4. Ôn tập hàng ngày (📚)
5. Track progress (thống kê)

---

**Happy learning! 🇯🇵📚**
