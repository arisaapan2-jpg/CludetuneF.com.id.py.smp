// Elemen DOM
const ownerToolsBtn = document.getElementById('owner-tools-btn');
const ownerModal = document.getElementById('owner-modal');
const closeOwnerModal = document.getElementById('close-owner-modal');
const viewHistoryBtn = document.getElementById('view-history-btn');
const historyModal = document.getElementById('history-modal');
const closeHistoryModal = document.getElementById('close-history-modal');
const userHistoryList = document.getElementById('user-history-list');
const kickBtn = document.getElementById('kick-btn');
const kickpermBtn = document.getElementById('kickperm-btn');

// Buka/Tutup Modal Owner Tools
ownerToolsBtn.addEventListener('click', () => {
    const currentUser = JSON.parse(sessionStorage.getItem('cludenateF-currentUser'));
    if (currentUser.role !== 'owner') {
        alert('Hanya owner yang bisa mengakses fitur ini!');
        return;
    }
    sidebar.classList.remove('active');
    ownerModal.classList.add('active');
});
closeOwnerModal.addEventListener('click', () => ownerModal.classList.remove('active'));

// Tampilkan Riwayat Semua Pengguna
viewHistoryBtn.addEventListener('click', () => {
    ownerModal.classList.remove('active');
    historyModal.classList.add('active');

    // Tampilkan Data Pengguna
    userHistoryList.innerHTML = '';
    users.forEach(user => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <strong>Username:</strong> ${user.username}<br>
            <strong>Role:</strong> ${user.role}<br>
            <strong>Status:</strong> ${user.banned ? 'Dibanned' : 'Aktif'}<br>
            <strong>Riwayat Aktivitas:</strong><br>
            ${user.activity.map(act => `- ${act.action} pada ${act.time}`).join('<br>')}
        `;
        userHistoryList.appendChild(item);
    });
});
closeHistoryModal.addEventListener('click', () => historyModal.classList.remove('active'));

// Kick Sementara
kickBtn.addEventListener('click', () => {
    const username = document.getElementById('kick-username').value;
    const password = document.getElementById('kick-password').value;

    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        alert('Username atau password salah!');
        return;
    }

    user.banned = true;
    user.activity.push({ action: 'Dikick Sementara', time: new Date().toLocaleString('id-ID') });
    localStorage.setItem('cludenateF-users', JSON.stringify(users));
    alert(`Akun ${username} berhasil dikick sementara!`);
    document.getElementById('kick-username').value = '';
    document.getElementById('kick-password').value = '';
});

// Kick Permanen
kickpermBtn.addEventListener('click', () => {
    const username = document.getElementById('kickperm-username').value;
    const password = document.getElementById('kickperm-password').value;

    const userIndex = users.findIndex(u => u.username === username && u.password === password);
    if (userIndex === -1) {
        alert('Username atau password salah!');
        return;
    }

    users[userIndex].banned = true;
    users[userIndex].role = 'banned';
    users[userIndex].activity.push({ action: 'Dikick Permanen', time: new Date().toLocaleString('id-ID') });
    localStorage.setItem('cludenateF-users', JSON.stringify(users));
    alert(`Akun ${username} berhasil dikick permanen!`);
    document.getElementById('kickperm-username').value = '';
    document.getElementById('kickperm-password').value = '';
});
