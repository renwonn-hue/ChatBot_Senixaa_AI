# 🤖 AI Universal Chatbot

**Hacktiv8 Final Project — AI Productivity and AI API Integration for Developers**

Chatbot berbasis AI yang dapat menjawab SEMUA pertanyaan tanpa batasan topik, ditenagai oleh **Google Gemini 1.5 Flash** via Vertex AI.

---

## ✨ Fitur

- **Universal** — menerima semua jenis pertanyaan (teknologi, pendidikan, bisnis, kesehatan, dll.)
- **Multi-auth fallback** — mencoba 4 strategi autentikasi secara otomatis (Bearer + API Key, v1/v1beta)
- **Riwayat percakapan** — tersimpan di localStorage, tidak hilang saat refresh
- **Format Markdown** — bold, italic, kode, bullet list
- **Debug panel** — tampilkan detail error saat API gagal
- **Responsive** — bekerja di desktop, tablet, dan mobile
- **Client-side only** — tidak butuh server/backend

---

## 🛠️ Teknologi

| Komponen | Detail |
|---|---|
| **AI Model** | Google Gemini 1.5 Flash |
| **API** | Google Generative AI (Vertex AI) |
| **Auth** | Bearer Token / API Key |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| **Storage** | localStorage |

---

## 📋 Parameter Konfigurasi

```javascript
CONFIG = {
    temperature: 0.7,      // kreativitas jawaban (0=presisi, 1=kreatif)
    maxTokens: 2048,       // panjang maksimum respons
    topP: 0.95,            // nucleus sampling
    topK: 40,              // top-k sampling
    safetySettings: BLOCK_NONE  // semua topik diizinkan
}
```

---

## 🚀 Cara Menjalankan

1. Clone repository:
   ```bash
   git clone https://github.com/username/chatbot-ai.git
   cd chatbot-ai
   ```

2. Buka `index.html` di browser (double-click atau drag ke browser)

3. Atau gunakan Live Server di VS Code:
   - Install extension **Live Server**
   - Klik kanan `index.html` → **Open with Live Server**

> ⚠️ Tidak memerlukan Node.js, server, atau instalasi apapun.

---

## 🔑 API Key

API Key sudah dikonfigurasi di `script.js`. Untuk mengganti:

```javascript
const CONFIG = {
    apiKey: 'YOUR_API_KEY_HERE',
    ...
}
```

Dapatkan API Key di: https://aistudio.google.com/app/apikey

---

## 📁 Struktur File

```
ChatBot AI/
├── index.html      # Struktur UI
├── style.css       # Styling
├── script.js       # Logic chatbot + API call
├── package.json    # Project metadata
├── .env            # Environment variables (tidak di-commit)
└── README.md       # Dokumentasi ini
```

---

## 👤 Author

**Taufik Hidayat** — Hacktiv8 Batch [X]
