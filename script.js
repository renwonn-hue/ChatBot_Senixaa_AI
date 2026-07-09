// ═══════════════════════════════════════════════════════════════════════════
// AI UNIVERSAL CHATBOT v8.0
// Fix: AQ. authorization key menggunakan header x-goog-api-key (bukan ?key=)
// Ref: https://ai.google.dev/gemini-api/docs/generate-content/api-key
// ═══════════════════════════════════════════════════════════════════════════

const CONFIG = {
    // AQ. = Google AI Studio Authorization Key
    // HARUS pakai header x-goog-api-key, bukan query param ?key=
    apiKey: 'AQ.Ab8RN6JstmS6NBR5Lsi_mkrX6CajFEzRDqWcNIGXeq_KLWihMw',

    // Endpoint Gemini 2.5 Flash - native endpoint (wajib untuk AQ. key)
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',

    // System prompt universal - terima SEMUA pertanyaan
    systemPrompt: `Kamu adalah AI Assistant universal yang sangat helpful.

ATURAN:
- Jawab SEMUA pertanyaan tanpa terkecuali, tidak ada batasan topik
- Gunakan bahasa yang sama dengan pengguna (Indonesia atau Inggris)
- Jawab langsung, jelas, dan akurat
- Gunakan format yang rapi (bullet point, bold) jika membantu
- Jika tidak tahu, katakan jujur

Kamu bisa membantu tentang: teknologi, programming, sains, matematika, bahasa, sejarah, kesehatan, bisnis, seni, olahraga, kuliner, travel, dan APAPUN lainnya.`,

    generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
        topP: 0.95,
        topK: 40
    },

    // Safety settings - izinkan semua topik
    safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT',        threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_HATE_SPEECH',       threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' }
    ]
};

// ─── State ───────────────────────────────────────────────────────────────────
const state = {
    history: [],      // { role: 'user'|'assistant', text: string }
    loading: false
};

// ─── Helper: ambil elemen DOM ─────────────────────────────────────────────────
const $ = id => document.getElementById(id);

// ═══════════════════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    loadHistory();
    bindEvents();
    $('messageInput').focus();
    console.log('[Chatbot] v8.0 ready – AQ. key via x-goog-api-key header');
});

function bindEvents() {
    $('chatForm').addEventListener('submit', onSubmit);
    $('clearBtn').addEventListener('click', onClear);
    $('messageInput').addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            $('chatForm').dispatchEvent(new Event('submit', { cancelable: true }));
        }
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// SUBMIT HANDLER
// ═══════════════════════════════════════════════════════════════════════════
async function onSubmit(e) {
    e.preventDefault();
    if (state.loading) return;

    const input = $('messageInput');
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    state.loading = true;

    renderMessage('user', text);
    state.history.push({ role: 'user', text });

    setLoading(true);
    setStatus('loading');

    try {
        const reply = await callGemini(text);
        renderMessage('bot', reply);
        state.history.push({ role: 'assistant', text: reply });
        saveHistory();
        setStatus('active');
    } catch (err) {
        console.error('[Chatbot] API Error:', err);
        renderMessage('bot', formatError(err), true);
        setStatus('error');
    } finally {
        state.loading = false;
        setLoading(false);
        input.focus();
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// GEMINI API CALL
// Menggunakan header x-goog-api-key (wajib untuk AQ. authorization key)
// ═══════════════════════════════════════════════════════════════════════════
async function callGemini(userText) {
    // Bangun array contents: system context + riwayat + pesan baru
    const contents = buildContents(userText);

    const body = {
        contents,
        generationConfig: CONFIG.generationConfig,
        safetySettings: CONFIG.safetySettings
    };

    console.log('[Chatbot] Sending request to Gemini...');
    console.log('[Chatbot] Endpoint:', CONFIG.endpoint);

    // AQ. key bekerja via header x-goog-api-key ke native Gemini endpoint
    const url = `${CONFIG.endpoint}?key=${encodeURIComponent(CONFIG.apiKey)}`;

    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': CONFIG.apiKey
        },
        body: JSON.stringify(body)
    });

    // Parse response JSON
    let data;
    try {
        data = await res.json();
    } catch {
        throw new Error(`Server mengembalikan respons bukan JSON (status ${res.status})`);
    }

    // Handle error HTTP
    if (!res.ok) {
        const msg = data?.error?.message || res.statusText || 'Unknown error';
        const code = data?.error?.code || res.status;
        console.error('[Chatbot] API error response:', data);
        throw new Error(`${code}: ${msg}`);
    }

    // Ekstrak teks dari respons
    return extractText(data);
}

// ─── Bangun array contents untuk Gemini ──────────────────────────────────────
function buildContents(userText) {
    const contents = [];

    // System prompt sebagai giliran pertama user+model
    contents.push({ role: 'user',  parts: [{ text: CONFIG.systemPrompt }] });
    contents.push({ role: 'model', parts: [{ text: 'Siap! Saya akan membantu menjawab semua pertanyaan Anda.' }] });

    // Riwayat percakapan (maksimal 10 pesan terakhir)
    const recent = state.history.slice(-10);
    for (const msg of recent) {
        contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        });
    }

    // Pesan user terbaru
    contents.push({ role: 'user', parts: [{ text: userText }] });

    return contents;
}

// ─── Ekstrak teks dari respons Gemini ────────────────────────────────────────
function extractText(data) {
    const candidate = data?.candidates?.[0];

    if (!candidate) {
        throw new Error('Respons API tidak memiliki candidates');
    }

    const finishReason = candidate.finishReason;
    if (finishReason === 'SAFETY') {
        throw new Error('Respons diblokir safety filter. Coba pertanyaan lain.');
    }

    const text = candidate?.content?.parts?.[0]?.text;
    if (!text?.trim()) {
        throw new Error('Respons API kosong atau tidak valid');
    }

    console.log('[Chatbot] Response received, length:', text.length);
    return text.trim();
}

// ═══════════════════════════════════════════════════════════════════════════
// RENDER MESSAGE
// ═══════════════════════════════════════════════════════════════════════════
function renderMessage(role, content, isError = false) {
    const chatMessages = $('chatMessages');

    const group = document.createElement('div');
    group.className = 'message-group';

    const bubble = document.createElement('div');
    bubble.className = `message ${role}-message${isError ? ' error-message' : ''}`;

    const msgContent = document.createElement('div');
    msgContent.className = 'message-content';
    msgContent.innerHTML = toHTML(content);

    const timestamp = document.createElement('span');
    timestamp.className = 'message-time';
    timestamp.textContent = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit', minute: '2-digit'
    });

    bubble.appendChild(msgContent);
    bubble.appendChild(timestamp);
    group.appendChild(bubble);
    chatMessages.appendChild(group);

    // Scroll ke bawah
    requestAnimationFrame(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });
}

// ─── Konversi teks Markdown sederhana ke HTML ─────────────────────────────────
function toHTML(text) {
    return text
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g,     '<em>$1</em>')
        .replace(/`([^`]+)`/g,     '<code>$1</code>')
        .replace(/^#{1,3}\s+(.+)$/gm, '<strong>$1</strong>')
        .replace(/^[\s]*[-•*]\s+(.+)$/gm, '<li>$1</li>')
        .replace(/^\d+\.\s+(.+)$/gm,      '<li>$1</li>')
        .replace(/(<li>[\s\S]*?<\/li>)/g,  '<ul>$1</ul>')
        .replace(/\n/g, '<br>');
}

// ─── Format error untuk ditampilkan ke user ───────────────────────────────────
function formatError(err) {
    const msg = err.message || 'Terjadi kesalahan tidak diketahui';

    if (msg.includes('401') || msg.includes('403') || msg.includes('API_KEY_INVALID') || msg.includes('UNAUTHENTICATED')) {
        return `❌ **API Key tidak valid atau sudah kedaluwarsa.**\n\nSilakan buat API key baru di https://aistudio.google.com/app/apikey lalu update CONFIG.apiKey di script.js.\n\nDetail: ${msg}`;
    }
    if (msg.includes('400')) {
        return `❌ **Request tidak valid (400).**\n\nDetail: ${msg}`;
    }
    if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        return `⏳ **Quota habis atau terlalu banyak request.** Tunggu beberapa detik lalu coba lagi.\n\nDetail: ${msg}`;
    }
    if (msg.includes('500') || msg.includes('503')) {
        return `🔧 **Server Google sedang bermasalah.** Coba lagi dalam beberapa menit.\n\nDetail: ${msg}`;
    }
    if (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('network') || msg.includes('CORS')) {
        return `🌐 **Koneksi gagal.**\n\n**Kemungkinan penyebab:**\n- Tidak ada koneksi internet\n- File dibuka langsung (file://) — jalankan via server lokal: \`python -m http.server 8000\`\n- API key tidak valid\n\nDetail: ${msg}`;
    }
    return `❌ **Error:** ${msg}`;
}

// ═══════════════════════════════════════════════════════════════════════════
// CLEAR CHAT
// ═══════════════════════════════════════════════════════════════════════════
function onClear() {
    if (!confirm('Hapus semua percakapan?')) return;
    state.history = [];
    $('chatMessages').innerHTML = '';
    localStorage.removeItem('chatHistory');
    setStatus('active');

    // Tampilkan ulang welcome message
    renderWelcome();
}

function renderWelcome() {
    const chatMessages = $('chatMessages');
    chatMessages.innerHTML = `
        <div class="message-group">
            <div class="message bot-message">
                <div class="message-content">
                    <p>👋 Halo! Saya <strong>AI Universal Chatbot</strong>, siap membantu Anda.</p>
                    <p>Tanya apa saja — tidak ada batasan topik:</p>
                    <ul>
                        <li>💻 Teknologi &amp; Programming</li>
                        <li>📚 Pendidikan &amp; Sains</li>
                        <li>💼 Bisnis &amp; Karir</li>
                        <li>🏥 Kesehatan &amp; Gaya Hidup</li>
                        <li>🎨 Seni, Musik &amp; Hiburan</li>
                        <li>🌍 Travel &amp; Kuliner</li>
                        <li>🤖 AI &amp; Machine Learning</li>
                        <li>Dan <strong>topik apapun</strong> lainnya!</li>
                    </ul>
                    <p>Silakan mulai bertanya 😊</p>
                </div>
                <span class="message-time">Baru saja</span>
            </div>
        </div>`;
}

// ═══════════════════════════════════════════════════════════════════════════
// LOADING & STATUS
// ═══════════════════════════════════════════════════════════════════════════
function setLoading(show) {
    const indicator = $('loadingIndicator');
    const btn = $('sendBtn');
    if (indicator) indicator.classList.toggle('hidden', !show);
    if (btn) btn.disabled = show;
}

function setStatus(status) {
    const el = $('apiStatus');
    if (!el) return;
    el.textContent = { active: '🟢 Ready', loading: '🟡 Thinking...', error: '🔴 Error' }[status] || '⚪';
}

// ═══════════════════════════════════════════════════════════════════════════
// QUICK SEND (dipanggil dari tombol sidebar)
// ═══════════════════════════════════════════════════════════════════════════
function sendMessage(text) {
    const input = $('messageInput');
    if (!input) return;
    input.value = text;
    $('chatForm').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}

// ═══════════════════════════════════════════════════════════════════════════
// MODAL
// ═══════════════════════════════════════════════════════════════════════════
function closeError() {
    const m = $('errorModal');
    if (m) m.classList.add('hidden');
}
function closeInfo() {
    const m = $('infoModal');
    if (m) m.classList.add('hidden');
}

// ═══════════════════════════════════════════════════════════════════════════
// LOCAL STORAGE
// ═══════════════════════════════════════════════════════════════════════════
function saveHistory() {
    try {
        localStorage.setItem('chatHistory', JSON.stringify(state.history.slice(-30)));
    } catch (_) { /* quota exceeded — ignore */ }
}

function loadHistory() {
    try {
        const saved = localStorage.getItem('chatHistory');
        if (saved) state.history = JSON.parse(saved);
    } catch (_) {
        state.history = [];
    }
}

console.log('%c🤖 AI Chatbot v8.0 – x-goog-api-key fix applied', 'color:#6366f1;font-weight:bold');
