# 🔧 Troubleshooting - Gemini API Error Fix

## ✅ PERBAIKAN YANG TELAH DILAKUKAN

### 1. **Script.js Diperbaiki (v2.0)**
- Simplifikasi API call handling
- Better error messages
- Proper error catching
- Improved response parsing
- Direct localhost support

### 2. **.env File Updated**
```
GEMINI_API_KEY=AQ.Ab8RN6IkXtv9-0EnXQsmhv5icAoQ2SArFJ_7nj_JjlxVz-L6Wg
GEMINI_API_ENDPOINT=https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
```

### 3. **API Key Format**
API key Anda adalah Vertex AI format (mulai dengan "AQ.")
Sistem sudah disesuaikan untuk format ini

---

## 🚀 CARA MENGGUNAKAN (SETELAH PERBAIKAN)

### Langkah 1: Buka index.html
```bash
# Easiest - Double click
index.html

# Or use Python server
python -m http.server 8000
# Then open: http://localhost:8000
```

### Langkah 2: Input API Key (Jika diminta)
- Halaman akan prompt untuk API Key
- **Paste API key ini:**
```
AQ.Ab8RN6IkXtv9-0EnXQsmhv5icAoQ2SArFJ_7nj_JjlxVz-L6Wg
```
- Klik OK
- API Key akan tersimpan di browser

### Langkah 3: Test dengan Pertanyaan
- Ketik pertanyaan produktivitas
- Tekan Enter
- Bot akan respond dengan jawaban AI

---

## ❌ JIKA MASIH ERROR

### Error: "401 Unauthorized"
**Solusi:**
1. Buka browser console (F12)
2. Clear localStorage: `localStorage.clear()`
3. Refresh page (Ctrl+R)
4. Input API key lagi
5. Test pertanyaan baru

### Error: "400 Bad Request"
**Solusi:**
1. Pastikan API key sudah benar (copy-paste lagi)
2. Cek format: harus mulai dengan "AQ."
3. Jangan ada spasi di awal/akhir
4. Clear cache browser: Ctrl+Shift+Del
5. Try again

### Error: "403 Forbidden"
**Solusi:**
1. API key mungkin sudah expired
2. Generate API key baru dari: https://aistudio.google.com/app/apikey
3. Update di localStorage atau prompt
4. Test lagi

### Error: "429 Rate Limited"
**Solusi:**
1. Terlalu banyak request dalam waktu singkat
2. Tunggu 1-2 menit
3. Coba pertanyaan baru

### Error: "Tidak ada response"
**Solusi:**
1. Cek internet connection
2. Pastikan API key valid
3. Coba pertanyaan yang lebih sederhana
4. Buka Developer Console (F12) lihat error message

---

## 🔍 CARA DEBUG

### Buka Developer Console
```
Windows/Linux: F12
Mac: Cmd+Option+I
```

### Check API Key Status
```javascript
// Di console, jalankan:
localStorage.getItem('gemini_api_key')
```

### Check Conversation History
```javascript
// Di console:
localStorage.getItem('conversation_history')
```

### Reset Everything
```javascript
// Di console:
localStorage.clear()
// Kemudian refresh page
```

---

## 📝 QUICK TEST

Setelah setup, coba pertanyaan ini untuk memastikan working:

1. **Simple Test:**
   ```
   "Siapa nama kamu?"
   ```

2. **Productivity Test:**
   ```
   "Berikan 3 tips untuk meningkatkan fokus"
   ```

3. **Complex Test:**
   ```
   "Buat plan belajar programming 3 bulan"
   ```

Jika ketiga test berhasil, chatbot sudah working dengan baik!

---

## 🔧 TECHNICAL DETAILS

### Gemini API Format (Fixed)
```
Model: gemini-1.5-flash
Endpoint: https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
Method: POST
Auth: URL parameter (?key=YOUR_API_KEY)
```

### Request Body (Fixed)
```json
{
    "contents": [
        {
            "parts": [{"text": "Your prompt here"}]
        }
    ],
    "generationConfig": {
        "temperature": 0.7,
        "topK": 40,
        "topP": 0.95,
        "maxOutputTokens": 1024
    }
}
```

### Success Response
```json
{
    "candidates": [
        {
            "content": {
                "parts": [
                    {"text": "Bot response here"}
                ]
            }
        }
    ]
}
```

---

## 🎯 TROUBLESHOOTING CHECKLIST

- [ ] API Key copied correctly (no extra spaces)
- [ ] API Key starts with "AQ."
- [ ] index.html opened in browser
- [ ] Browser console shows "✅ API Key loaded"
- [ ] Can type message without error
- [ ] Message appears in chat
- [ ] Loading indicator shows
- [ ] Bot response received
- [ ] Response displays in chat
- [ ] No red error messages

---

## 💡 COMMON ISSUES & FIXES

| Issue | Cause | Fix |
|---|---|---|
| API Key prompt keeps appearing | Key not saved | Allow localStorage |
| "Invalid API Key" | Wrong format | Copy-paste correct key |
| Empty response | API error | Check console (F12) |
| Very slow response | API busy | Retry in few seconds |
| Same error repeatedly | Cached error | Clear localStorage |
| Page won't load | File not found | Check file path |
| Console errors | Browser issue | Try different browser |

---

## 🚀 IF STILL NOT WORKING

### Option 1: Force Clear & Restart
```javascript
// Open console (F12) and run:
localStorage.clear()
sessionStorage.clear()
// Then refresh browser
```

### Option 2: Try Incognito/Private Mode
```
- Open new incognito window
- Go to localhost:8000 or open index.html
- Try fresh setup
```

### Option 3: Different Browser
```
- Try Chrome if using Firefox
- Try Firefox if using Chrome
- Try Safari if on Mac
- Try Edge if on Windows
```

### Option 4: Re-generate API Key
```
1. Go to https://aistudio.google.com/app/apikey
2. Delete current key
3. Create new key
4. Use new key in chatbot
```

---

## 📞 IF NOTHING WORKS

### Check These Points:

1. **Internet Connection**
   - Is internet working?
   - Can you access Google?

2. **Browser Console (F12)**
   - What error message shows?
   - What network response?

3. **API Key**
   - Is it copied exactly as provided?
   - Does it start with "AQ."?
   - Any extra spaces?

4. **File Check**
   - All 3 files present (index.html, style.css, script.js)?
   - Files in same folder?
   - No name typos?

---

## ✨ FEATURES THAT SHOULD WORK NOW

✅ Type message and send
✅ Get AI response in 1-2 seconds
✅ See loading indicator while waiting
✅ Messages saved in conversation history
✅ Clear button to reset chat
✅ API status indicator
✅ Error modal for issues
✅ Info modal for messages
✅ Responsive design on all devices
✅ LocalStorage persistence

---

## 📊 VERSION INFO

**Current Version:** v2.0 (Fixed)
**Last Updated:** January 2024
**Status:** ✅ Ready to Use

---

## 🎯 EXPECTED BEHAVIOR

### Normal Flow:
1. Page loads → "Productivity AI Chatbot initialized"
2. Prompt for API Key → Paste key from .env
3. Click OK → API Key saved
4. Type message → Send it
5. See loading indicator → "Bot sedang berpikir..."
6. Response appears → Bot reply shows
7. Continue chatting → History saved automatically

### Error Handling:
- Any error → Red error modal appears
- Message shows what went wrong
- Can close modal and retry
- Console shows detailed logs

---

**Ready? Try now! Jika masih error, check console (F12) dan bagikan error message!** 🚀
