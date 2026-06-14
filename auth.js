// Elemen DOM
const authPage = document.getElementById('auth-page');
const chatPage = document.getElementById('chat-page');
const loginTab = document.getElementById('login-tab');
const registerTab = document.getElementById('register-tab');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const userDisplay = document.getElementById('user-display');

// Data Pengguna (sementara lokal storage)
let users = JSON.parse(localStorage.getItem('cludenateF-users')) || [
    { username: 'admin10102', password: 'sepatunyamahalcok1', role: 'owner', activity: [] }
];

// Switch Tab Auth
loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
});

registerTab.addEventListener('click', () => {
    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Registrasi Pengguna Baru
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;

    // Cek username sudah ada
    const exists = users.some(u => u.username === username);
    if (exists) {
        alert('Username sudah digunakan!');
        return;
    }

    // Tambah pengguna baru
    const newUser = {
        username: username,
        password: password,
        role: 'user',
        activity: [{ action: 'Daftar', time: new Date().toLocaleString('id-ID') }]
    };
    users.push(newUser);
    localStorage.setItem('cludenateF-users', JSON.stringify(users));
    alert('Akun berhasil dibuat! Silakan login.');
    registerForm.reset();
    loginTab.click();
});

// Login Pengguna
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    // Cek kredensial
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        alert('Username atau password salah!');
        return;
    }

    // Simpan session pengguna
    sessionStorage.setItem('cludenateF-currentUser', JSON.stringify(user));
    userDisplay.textContent = `Login sebagai: ${username}`;

    // Tambah aktivitas login
    user.activity.push({ action: 'Login', time: new Date().toLocaleString('id-ID') });
    localStorage.setItem('cludenateF-users', JSON.stringify(users));

    // Pindah ke halaman chat
    authPage.classList.remove('active');
    chatPage.classList.add('active');
});

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    // Tambah aktivitas logout
    const currentUser = JSON.parse(sessionStorage.getItem('cludenateF-currentUser'));
    const userIndex = users.findIndex(u => u.username === currentUser.username);
    users[userIndex].activity.push({ action: 'Logout', time: new Date().toLocaleString('id-ID') });
    localStorage.setItem('cludenateF-users', JSON.stringify(users));

    // Hapus session
    sessionStorage.removeItem('cludenateF-currentUser');
    chatPage.classList.remove('active');
    authPage.classList.add('active');
    loginForm.reset();
});
