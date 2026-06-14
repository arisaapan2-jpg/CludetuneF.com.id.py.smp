// Elemen DOM
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatHistory = document.getElementById('chat-history');
const menuBtn = document.getElementById('menu-btn');
const closeMenu = document.getElementById('close-menu');
const sidebar = document.getElementById('sidebar');
const apkBtn = document.getElementById('apk-btn');
const apkModal = document.getElementById('apk-modal');
const closeApkModal = document.getElementById('close-apk-modal');
const fileUpload = document.getElementById('file-upload');

// Data Riwayat Chat (lokal storage)
let chatData = JSON.parse(localStorage.getItem('cludenateF-chats')) || {};
const currentUser = JSON.parse(sessionStorage.getItem('cludenateF-currentUser'));

// Buka/Tutup Sidebar
menuBtn.addEventListener('click', () => sidebar.classList.add('active'));
closeMenu.addEventListener('click', () => sidebar.classList.remove('active'));

// Buka/Tutup Modal APK
apkBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
    apkModal.classList.add('active');
});
closeApkModal.addEventListener('click', () => apkModal.classList.remove('active'));

// Tampilkan Riwayat Chat
function loadChatHistory() {
    const userId = currentUser.username;
    if (!chatData[userId]) chatData[userId] = [];
    
    chatHistory.innerHTML = '';
    chatData[userId].forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${msg.sender === 'user' ? 'user-message' : 'ai-message'}`;
        
        let msgContent = msg.text;
        if (msg.file) {
            msgContent += `<br><small>File: ${msg.file.name} (klik untuk lihat)</small>`;
        }
        
        msgDiv.innerHTML = `${msgContent} ${msg.sender === 'ai' ? '<button class="copy-btn"><i class="fas fa-copy"></i></button>' : ''}`;
        chatHistory.appendChild(msgDiv);

        // Fitur Copy Pesan
        if (msg.sender === 'ai') {
            msgDiv.querySelector('.copy-btn').addEventListener('click', () => {
                navigator.clipboard.writeText(msg.text);
                alert('Pesan berhasil disalin!');
            });
        }
    });

    // Scroll ke bawah
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Kirim Pesan
function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    const userId = currentUser.username;
    if (!chatData[userId]) chatData[userId] = [];

    // Tambah Pesan Pengguna
    chatData[userId].push({ sender: 'user', text: message, time: new Date() });
    localStorage.setItem('cludenateF-chats', JSON.stringify(chatData));
    chatInput.value = '';
    loadChatHistory();

    // Cek Command Khusus
    if (message === '/apk') {
        apkBtn.click();
        return;
    } else if (message === '/ownertolls' || message === '/riwayat') {
        if (currentUser.role === 'owner') {
            document.getElementById('owner-tools-btn').click();
        } else {
            addAIMessage('Maaf, fitur ini hanya untuk owner!');
        }
        return;
    }

    // Respon AI (contoh dasar)
    let aiResponse = '';
    if (message.toLowerCase().includes('coding') || message.toLowerCase().includes('js') || message.toLowerCase().includes('python')) {
        aiResponse = 'Saya bisa bantu pembelajaran coding! Misal untuk JavaScript: `console.log("Halo Dunia");` atau Python: `print("Halo Dunia")`.';
    } else if (message.toLowerCase().includes('pelajaran')) {
        aiResponse = 'Saya bisa bantu semua bidang pelajaran, mulai dari Matematika, Bahasa Indonesia, hingga IPA! Mau tanya tentang apa?';
    } else if (message.toLowerCase().includes('analisis')) {
        aiResponse = 'Saya bisa analisis foto, video, atau file yang kamu kirim! Silakan upload file nya ya.';
    } else {
        aiResponse = `Terima kasih atas pesanmu: "${message}". cludenateF siap membantu segala kebutuhanmu!`;
    }

    // Tambah Respon AI
    setTimeout(() => addAIMessage(aiResponse), 800);
}

// Tambah Pesan AI
function addAIMessage(text) {
    const userId = currentUser.username;
    chatData[userId].push({ sender: 'ai', text: text, time: new Date() });
    localStorage.setItem('cludenateF-chats', JSON.stringify(chatData));
    loadChatHistory();
}

// Kirim Pesan dengan Tombol atau Enter
sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Upload File
fileUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const userId = currentUser.username;
    chatData[userId].push({ sender: 'user', text: `Mengirim file:`, file: file, time: new Date() });
    localStorage.setItem('cludenateF-chats', JSON.stringify(chatData));
    loadChatHistory();

    // Respon AI untuk File
    setTimeout(() => {
        addAIMessage(`File "${file.name}" berhasil diterima! Saya bisa analisis isi file ini jika diperlukan.`);
    }, 1000);
});

// Load Riwayat saat masuk
loadChatHistory();
