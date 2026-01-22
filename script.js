// Authentication and Validation functions

// Check if user is logged in
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    const currentPage = window.location.pathname.split('/').pop();
    
    // If not logged in and not on login page, redirect to login
    if (!currentUser && currentPage !== 'login.html' && currentPage !== '') {
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

// Helpers for user storage
function getStoredUsersMap() {
    const usersJson = localStorage.getItem('appUsers');
    const usersArray = usersJson ? JSON.parse(usersJson) : [];
    const map = {};
    usersArray.forEach(u => { map[u.username] = u; });
    return map;
}

function saveUser(user) {
    const usersJson = localStorage.getItem('appUsers');
    const usersArray = usersJson ? JSON.parse(usersJson) : [];
    // Prevent duplicate by username or email
    if (usersArray.some(u => u.username === user.username)) {
        throw new Error('Username already exists');
    }
    if (usersArray.some(u => u.email === user.email)) {
        throw new Error('Email already registered');
    }
    usersArray.push(user);
    localStorage.setItem('appUsers', JSON.stringify(usersArray));
}

// Login functionality
function handleLogin(event) {
    if (event) {
        event.preventDefault();
    }
    
    const username = document.getElementById('username')?.value;
    const password = document.getElementById('password')?.value;
    const remember = document.getElementById('remember')?.checked;
    
    // Demo users (roles: admin, dosen, mahasiswa)
    const demoUsers = {
        'admin': { password: 'admin123', role: 'admin', name: 'Admin' },
        'dosen': { password: 'dosen123', role: 'dosen', name: 'Mr. Anton' },
        'dosen_demo': { password: 'dosen123', role: 'dosen', name: 'Demo Dosen' },
        'mahasiswa': { password: 'mhs123', role: 'mahasiswa', name: 'Mahasiswa' }
    };
    // Merge with stored users
    const storedUsers = getStoredUsersMap();
    const users = { ...demoUsers };
    Object.keys(storedUsers).forEach(u => {
        users[u] = { password: storedUsers[u].password, role: storedUsers[u].role, name: storedUsers[u].name };
    });
    
    if (users[username] && users[username].password === password) {
        const userData = {
            username: username,
            role: users[username].role,
            name: users[username].name
        };
        
        localStorage.setItem('currentUser', JSON.stringify(userData));
        
        if (remember) {
            localStorage.setItem('rememberMe', 'true');
        }
        
        // Redirect based on role
        if (userData.role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        } else {
            window.location.href = 'index.html';
        }
    } else {
        alert('Invalid username or password!');
    }
}

// Registration functionality
function handleRegister(event) {
    if (event) {
        event.preventDefault();
    }
    const name = document.getElementById('regName')?.value?.trim();
    const username = document.getElementById('regUsername')?.value?.trim();
    const email = document.getElementById('regEmail')?.value?.trim();
    const password = document.getElementById('regPassword')?.value;
    const role = document.getElementById('regRole')?.value || 'dosen';

    if (!name || !username || !email || !password) {
        alert('Please complete all fields');
        return;
    }
    try {
        saveUser({ name, username, email, password, role });
        // Flag success message and switch to login
        localStorage.setItem('registrationSuccess', 'true');
        // Reset form fields
        document.getElementById('registerForm').reset();
        showLoginView();
    } catch (e) {
        alert(e.message || 'Registration failed');
    }
}

// Logout functionality
function handleLogout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberMe');
    window.location.href = 'login.html';
}

// Get current user info
function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

// Update user display name in header
function updateUserDisplay() {
    const user = getCurrentUser();
    if (user) {
        const nameElements = document.querySelectorAll('.user-info span');
        if (nameElements.length > 0) {
            nameElements[0].textContent = `Hi, ${user.username}`;
        }
        
        // Update avatar initial
        const avatar = document.querySelector('.avatar');
        if (avatar) {
            avatar.textContent = (user.username || '').charAt(0).toUpperCase();
        }
    }
}

function updateWelcomeGreeting() {
    const user = getCurrentUser();
    if (!user) return;
    const welcomeTitle = document.querySelector('.welcome-card h1');
    if (welcomeTitle) {
        welcomeTitle.textContent = `Selamat Datang, ${user.username}!`;
    }
}

// Validation and interactivity functions

// Score input validation
document.addEventListener('DOMContentLoaded', function() {
    // Setup login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    // Setup register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    // Toggle buttons
    const showRegisterLink = document.getElementById('showRegister');
    const showRegisterBtn = document.getElementById('showRegisterBtn');
    const showLoginBtn = document.getElementById('showLoginBtn');
    if (showRegisterLink) {
        showRegisterLink.addEventListener('click', function(e) { e.preventDefault(); showRegisterView(); });
    }
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', function() { showRegisterView(); });
    }
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', function() { showLoginView(); });
    }
    
    // Check authentication for protected pages
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage !== 'login.html' && currentPage !== '') {
        checkAuth();
    } else if (currentPage === 'login.html' && getCurrentUser()) {
        // If already logged in, redirect to dashboard
        const user = getCurrentUser();
        if (user.role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        } else {
            window.location.href = 'index.html';
        }
    }
    // Show registration success message on login page
    if (currentPage === 'login.html') {
        const success = localStorage.getItem('registrationSuccess');
        if (success) {
            alert('Registration successful! Please login.');
            localStorage.removeItem('registrationSuccess');
        }
    }
    
    // Update user display if logged in
    updateUserDisplay();
    updateWelcomeGreeting();
    
    // Setup logout listeners
    const logoutButtons = document.querySelectorAll('.logout-btn');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    });
    const scoreInputs = document.querySelectorAll('.score-input');
    
    scoreInputs.forEach(input => {
        input.addEventListener('input', function() {
            const value = parseInt(this.value);
            if (value > 100) {
                this.classList.add('error');
                // Show error message
                if (!this.nextElementSibling?.classList.contains('error-message')) {
                    const errorMsg = document.createElement('span');
                    errorMsg.className = 'error-message';
                    errorMsg.textContent = '⚠️ Max score is 100';
                    this.parentNode.insertBefore(errorMsg, this.nextSibling);
                }
            } else {
                this.classList.remove('error');
                const errorMsg = this.nextElementSibling;
                if (errorMsg && errorMsg.classList.contains('error-message')) {
                    errorMsg.remove();
                }
            }
        });
    });

    // Search functionality
    const searchInput = document.getElementById('studentSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const rows = document.querySelectorAll('#studentTableBody tr');
            
            rows.forEach(row => {
                const nim = row.cells[0].textContent.toLowerCase();
                const name = row.cells[1].textContent.toLowerCase();
                if (nim.includes(searchTerm) || name.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }

    // Draw chart for activity
    drawActivityChart();

    // Build lecturer ratings on home page
    if (currentPage === 'index.html' || currentPage === '') {
        renderLecturerRatingsOverhauled();
    }

    // Build lecturer scores on assessment form
    if (currentPage === 'assessment-form.html') {
        renderLecturerScores();
    }
    // Build lecturer history
    if (currentPage === 'assessment-history.html') {
        renderLecturerHistory();
        const search = document.getElementById('historySearch');
        if (search) {
            search.addEventListener('input', function() {
                renderLecturerHistory(search.value.trim().toLowerCase());
                updateHistorySummary();
            });
        }
        const exportBtn = document.getElementById('exportHistoryBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', exportLecturerHistoryPdf);
        }
        updateHistorySummary();
    }
});

// View toggle helpers
function showRegisterView() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const subtitle = document.getElementById('authSubtitle');
    const demo = document.getElementById('demoCreds');
    if (loginForm && registerForm) {
        loginForm.style.display = 'none';
        registerForm.style.display = 'flex';
    }
    if (subtitle) subtitle.textContent = 'Create your account';
    if (demo) demo.style.display = 'none';
}

function showLoginView() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const subtitle = document.getElementById('authSubtitle');
    const demo = document.getElementById('demoCreds');
    if (loginForm && registerForm) {
        loginForm.style.display = 'flex';
        registerForm.style.display = 'none';
    }
    if (subtitle) subtitle.textContent = 'Welcome back! Please login to your account';
    if (demo) demo.style.display = 'block';
}

function drawActivityChart() {
    const canvas = document.getElementById('activityChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 150;

    // Simple line chart
    const data = [65, 70, 55, 72];
    const labels = ['Jan', 'Feb', 'Mar', 'Apr'];
    
    const chartHeight = 100;
    const chartWidth = 300;
    const startX = 50;
    const startY = 120;
    
    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = startY - (i * chartHeight / 4);
        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.lineTo(startX + chartWidth, y);
        ctx.stroke();
    }

    // Draw line
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((value, index) => {
        const x = startX + (index * chartWidth / 3);
        const y = startY - ((value - 50) / 30) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // Draw point
        ctx.fillStyle = '#1e3a8a';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    });
    
    ctx.stroke();

    // Draw labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    labels.forEach((label, index) => {
        const x = startX + (index * chartWidth / 3);
        ctx.fillText(label, x, startY + 20);
    });
}

// Save Assessment
function saveAssessment() {
    const course = document.getElementById('courseSelect')?.value;
    const assessmentType = document.getElementById('assessmentType')?.value;
    
    if (!course || !assessmentType) {
        alert('Please select course and assessment type');
        return;
    }
    
    // Collect all scores
    const rows = document.querySelectorAll('#studentTableBody tr');
    const scores = [];
    
    rows.forEach(row => {
        const nim = row.cells[0].textContent;
        const name = row.cells[1].textContent;
        const score = row.cells[3].querySelector('input').value;
        const notes = row.cells[4].querySelector('input').value;
        
        if (score) {
            scores.push({ nim, name, score, notes });
        }
    });
    
    if (scores.length === 0) {
        alert('Please enter at least one score');
        return;
    }
    
    // Save to localStorage (for demo purposes)
    const assessments = JSON.parse(localStorage.getItem('assessments') || '[]');
    assessments.push({
        course,
        assessmentType,
        scores,
        date: new Date().toISOString()
    });
    
    localStorage.setItem('assessments', JSON.stringify(assessments));
    
    alert('Assessment saved successfully!');
    
    // Reset form
    resetForm();
}

// Reset Form
function resetForm() {
    const inputs = document.querySelectorAll('.score-input, .notes-input');
    inputs.forEach(input => {
        input.value = '';
        input.classList.remove('error');
    });
    
    // Remove error messages
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove());
}

// Export Data
function exportData() {
    const assessments = JSON.parse(localStorage.getItem('assessments') || '[]');
    
    if (assessments.length === 0) {
        alert('No assessment data to export');
        return;
    }
    
    // Create CSV content
    let csv = 'Student Name,NIM,Score,Assessment Type,Date\n';
    
    assessments.forEach(assessment => {
        assessment.scores.forEach(score => {
            csv += `${score.name},${score.nim},${score.score},${assessment.assessmentType},${assessment.date}\n`;
        });
    });
    
    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assessment_data_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    alert('Data exported successfully!');
}

// Lecturer rating logic
function getLecturersList() {
    // Example list; can be extended or loaded dynamically
    return [
        { id: 'DOS001', name: 'Dr. Andi Pratama', department: 'Teknik Informatika' },
        { id: 'DOS002', name: 'Prof. Siti Nurhaliza', department: 'Sistem Informasi' },
        { id: 'DOS003', name: 'Bpk. Budi Santoso', department: 'Ilmu Komputer' },
        { id: 'DOS004', name: 'Ibu. Rina Amalia', department: 'Teknik Informatika' },
        { id: 'DOS005', name: 'Dr. Maya Kartika', department: 'Sistem Informasi' },
        { id: 'DOS006', name: 'Prof. Rahmat Hidayat', department: 'Ilmu Komputer' },
        { id: 'DOS007', name: 'Bpk. Joko Prabowo', department: 'Teknik Informatika' },
        { id: 'DOS008', name: 'Ibu. Silvia Putri', department: 'Data Science' },
        { id: 'DOS009', name: 'Dr. Dedi Kurniawan', department: 'Kecerdasan Buatan' },
        { id: 'DOS010', name: 'Ibu. Lina Wulandari', department: 'Siber Keamanan' }
    ];
}

function getRatingsStore() {
    return JSON.parse(localStorage.getItem('lecturerRatings') || '{}');
}

function saveRatingsStore(store) {
    localStorage.setItem('lecturerRatings', JSON.stringify(store));
}

function setUserRating(lecturerId, rating) {
    const user = getCurrentUser();
    if (!user) return;
    const store = getRatingsStore();
    if (!store[lecturerId]) store[lecturerId] = {};
    store[lecturerId][user.username] = rating;
    saveRatingsStore(store);
}

function getLecturerAverage(lecturerId) {
    const store = getRatingsStore();
    const userRatings = store[lecturerId] || {};
    const values = Object.values(userRatings);
    if (values.length === 0) return 0;
    const sum = values.reduce((a, b) => a + b, 0);
    return Math.round((sum / values.length) * 10) / 10;
}

function getLecturerRatingsCount(lecturerId) {
    const store = getRatingsStore();
    const userRatings = store[lecturerId] || {};
    return Object.keys(userRatings).length;
}

function getUserRating(lecturerId) {
    const user = getCurrentUser();
    if (!user) return 0;
    const store = getRatingsStore();
    const userRatings = store[lecturerId] || {};
    return userRatings[user.username] || 0;
}

function renderLecturerRatings() {
    const grid = document.getElementById('lecturerGrid');
    if (!grid) return;
    const lecturers = getLecturersList();
    grid.innerHTML = '';
    lecturers.forEach(lec => {
        const card = document.createElement('div');
        card.className = 'lecturer-card';

        const header = document.createElement('div');
        header.className = 'lecturer-header';
        const avatar = document.createElement('div');
        avatar.className = 'lecturer-avatar';
        avatar.textContent = lec.name.charAt(0);
        const nameWrap = document.createElement('div');
        const name = document.createElement('div');
        name.className = 'lecturer-name';
        name.textContent = lec.name;
        const meta = document.createElement('div');
        meta.className = 'lecturer-meta';
        meta.textContent = lec.department;
        nameWrap.appendChild(name);
        nameWrap.appendChild(meta);
        header.appendChild(avatar);
        header.appendChild(nameWrap);

        const ratingRow = document.createElement('div');
        ratingRow.className = 'rating-row';
        const stars = document.createElement('div');
        stars.className = 'stars';
        const avg = document.createElement('div');
        avg.className = 'avg-badge';

        const currentUserRating = getUserRating(lec.id);
        updateAvgText();

        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('span');
            star.className = 'star' + (i <= currentUserRating ? ' active' : '');
            star.textContent = '★';
            star.title = `${i} / 5`;
            star.addEventListener('click', function() {
                setUserRating(lec.id, i);
                // Re-render stars state
                stars.querySelectorAll('.star').forEach((s, idx) => {
                    if (idx < i) s.classList.add('active'); else s.classList.remove('active');
                });
                updateAvgText();
            });
            stars.appendChild(star);
        }

        ratingRow.appendChild(stars);
        ratingRow.appendChild(avg);

        function updateAvgText() {
            const a = getLecturerAverage(lec.id);
            avg.textContent = `Avg: ${a.toFixed(1)}`;
        }

        card.appendChild(header);
        card.appendChild(ratingRow);
        grid.appendChild(card);
    });
}

function createLecturerCard(lec, onStarClick, clickable, readOnly) {
    const card = document.createElement('div');
    card.className = 'lecturer-card';
    if (clickable) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
            // Avoid card click when clicking on stars explicitly
            if (e.target && e.target.classList.contains('star')) return;
            window.location.href = `lecturer-evaluation.html?lecturerId=${encodeURIComponent(lec.id)}`;
        });
    }

    const header = document.createElement('div');
    header.className = 'lecturer-header';
    const avatar = document.createElement('div');
    avatar.className = 'lecturer-avatar';
    avatar.textContent = lec.name.charAt(0);
    const nameWrap = document.createElement('div');
    const name = document.createElement('div');
    name.className = 'lecturer-name';
    name.textContent = lec.name;
    const meta = document.createElement('div');
    meta.className = 'lecturer-meta';
    meta.textContent = lec.department;
    nameWrap.appendChild(name);
    nameWrap.appendChild(meta);
    header.appendChild(avatar);
    header.appendChild(nameWrap);

    const ratingRow = document.createElement('div');
    ratingRow.className = 'rating-row';
    const stars = document.createElement('div');
    stars.className = 'stars';
    const avg = document.createElement('div');
    avg.className = 'avg-badge';

    const currentUserRating = getUserRating(lec.id);
    updateAvgText();

    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.className = 'star' + (i <= currentUserRating ? ' active' : '');
        star.textContent = '★';
        star.title = `${i} / 5`;
        if (!readOnly) {
            star.addEventListener('click', function(e) {
            e.stopPropagation();
            setUserRating(lec.id, i);
            // Re-render stars state
            stars.querySelectorAll('.star').forEach((s, idx) => {
                if (idx < i) s.classList.add('active'); else s.classList.remove('active');
            });
            updateAvgText();
            if (onStarClick) onStarClick();
            });
        }
        stars.appendChild(star);
    }

    ratingRow.appendChild(stars);
    ratingRow.appendChild(avg);

    function updateAvgText() {
        const a = getLecturerAverage(lec.id);
        avg.textContent = `Avg: ${a.toFixed(1)}`;
    }

    card.appendChild(header);
    card.appendChild(ratingRow);
    return card;
}

function renderLecturerRatingsOverhauled(readOnly) {
    const ratedGrid = document.getElementById('lecturerRatedGrid');
    const unratedGrid = document.getElementById('lecturerUnratedGrid');
    if (!ratedGrid || !unratedGrid) return;
    ratedGrid.innerHTML = '';
    unratedGrid.innerHTML = '';
    const lecturers = getLecturersList();
    const user = getCurrentUser();
    const rated = [];
    const unrated = [];
    lecturers.forEach(lec => {
        const r = getUserRating(lec.id);
        if (r > 0) rated.push(lec); else unrated.push(lec);
    });

    rated.forEach(lec => {
        ratedGrid.appendChild(createLecturerCard(lec, () => {
            // after rating change, re-split
            renderLecturerRatingsOverhauled();
        }, true, readOnly));
    });
    unrated.forEach(lec => {
        unratedGrid.appendChild(createLecturerCard(lec, () => {
            renderLecturerRatingsOverhauled();
        }, true, readOnly));
    });
}

// Assessment Form: Render table of lecturer scores
function renderLecturerScores() {
    const tbody = document.getElementById('lecturerScoresBody');
    if (!tbody) return;
    const lecturers = getLecturersList();
    tbody.innerHTML = '';
    lecturers.forEach(lec => {
        const avg = getLecturerAverage(lec.id);
        const count = getLecturerRatingsCount(lec.id);
        const percent = Math.round((avg / 5) * 100);
        const tr = document.createElement('tr');
        const cells = [
            lec.id,
            lec.name,
            lec.department,
            avg > 0 ? avg.toFixed(1) : '-'
            , `${percent}%`,
            String(count)
        ];
        cells.forEach(text => {
            const td = document.createElement('td');
            td.textContent = text;
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}

// Assessment History: Only lecturers with ratings
function renderLecturerHistory(filterTerm) {
    const tbody = document.getElementById('lecturerHistoryBody');
    if (!tbody) return;
    const lecturers = getLecturersList();
    tbody.innerHTML = '';
    let idx = 1;
    lecturers.forEach(lec => {
        const avg = getLecturerAverage(lec.id);
        const count = getLecturerRatingsCount(lec.id);
        if (count === 0) return;
        if (filterTerm) {
            const hay = `${lec.id} ${lec.name} ${lec.department}`.toLowerCase();
            if (!hay.includes(filterTerm)) return;
        }
        const percent = Math.round((avg / 5) * 100);
        const tr = document.createElement('tr');
        const cells = [
            String(idx++),
            lec.id,
            lec.name,
            lec.department,
            avg.toFixed(1),
            `${percent}%`,
            String(count)
        ];
        cells.forEach(text => {
            const td = document.createElement('td');
            if (text.endsWith('%')) {
                const wrap = document.createElement('div');
                wrap.style.display = 'flex';
                wrap.style.alignItems = 'center';
                wrap.style.gap = '.5rem';
                const bar = document.createElement('div');
                bar.className = 'progress-bar';
                const fill = document.createElement('div');
                fill.className = 'progress-fill';
                fill.style.width = text;
                bar.appendChild(fill);
                const label = document.createElement('span');
                label.textContent = text;
                wrap.appendChild(bar);
                wrap.appendChild(label);
                td.appendChild(wrap);
            } else {
                td.textContent = text;
            }
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}

function updateHistorySummary() {
    const lecturers = getLecturersList();
    const rated = lecturers.filter(l => getLecturerRatingsCount(l.id) > 0);
    const total = rated.length;
    let globalAvg = 0;
    if (total > 0) {
        const sum = rated.reduce((acc, l) => acc + getLecturerAverage(l.id), 0);
        globalAvg = Math.round((sum / total) * 10) / 10;
    }
    const totalEl = document.getElementById('summaryTotal');
    const avgEl = document.getElementById('summaryAvg');
    if (totalEl) totalEl.textContent = `Total Dosen Dinilai: ${total}`;
    if (avgEl) avgEl.textContent = `Rata-rata Global: ${globalAvg.toFixed(1)}`;
}

function exportLecturerHistoryPdf() {
    const lecturers = getLecturersList();
    const rows = [];
    lecturers.forEach(lec => {
        const count = getLecturerRatingsCount(lec.id);
        if (count === 0) return;
        const avg = getLecturerAverage(lec.id);
        const percent = Math.round((avg / 5) * 100);
        rows.push([lec.id, lec.name, lec.department, avg.toFixed(1), `${percent}%`, String(count)]);
    });
    const win = window.open('', '_blank');
    if (!win) return;
    const today = new Date().toISOString().split('T')[0];
    win.document.write(`<!DOCTYPE html><html><head><title>Lecturer History ${today}</title>
    <style>
    body{font-family:Arial, sans-serif; padding:24px; color:#111827}
    h1{color:#1e3a8a}
    table{width:100%; border-collapse:collapse; margin-top:16px}
    th,td{border:1px solid #e5e7eb; padding:8px; text-align:left}
    th{background:#f3f4f6}
    .meta{color:#6b7280; font-size:12px}
    </style></head><body>
    <h1>Assessment History - Dosen Dinilai</h1>
    <div class="meta">Tanggal: ${today}</div>
    <table><thead><tr>
    <th>Kode</th><th>Nama</th><th>Departemen</th><th>Rata-rata</th><th>Persentase</th><th>Jumlah Penilai</th>
    </tr></thead><tbody>
    ${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}
    </tbody></table>
    <script>window.onload = function(){window.print();};<\/script>
    </body></html>`);
    win.document.close();
}

// Feedback storage and rendering
function getAllFeedbackEntries() {
    const entries = [];
    const lecturers = getLecturersList();
    const lecturersById = {};
    lecturers.forEach(l => { lecturersById[l.id] = l; });
    // Iterate localStorage keys for lecturerFeedback_ pattern
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith('lecturerFeedback_')) continue;
        try {
            const parts = key.split('_');
            // key format: lecturerFeedback_<lecId>_<username>
            const lecturerId = parts[1];
            const username = parts.slice(2).join('_');
            const data = JSON.parse(localStorage.getItem(key) || '{}');
            const ratings = [data.q1, data.q2, data.q3, data.q4]
                .map(v => parseInt(v, 10))
                .filter(n => !isNaN(n));
            const avg = ratings.length ? (ratings.reduce((a,b)=>a+b,0) / ratings.length) : 0;
            entries.push({
                lecturerId,
                lecturerName: lecturersById[lecturerId]?.name || lecturerId,
                student: username,
                avg,
                comment: data.q5_comment || ''
            });
        } catch (_) { /* ignore parse errors */ }
    }
    return entries;
}

function renderFeedbackList() {
    const section = document.getElementById('feedbackSection');
    const tbody = document.getElementById('feedbackListBody');
    const summary = document.getElementById('feedbackSummary');
    if (!section || !tbody) return;
    const user = getCurrentUser();
    if (!user) return;
    // Only show for dosen and admin
    if (user.role === 'dosen' || user.role === 'admin') {
        section.style.display = 'block';
        const filtered = getAllFeedbackEntries();
        const count = filtered.length;
        const avg = count ? (filtered.reduce((a,b)=>a + (b.avg || 0), 0) / count) : 0;
        if (summary) summary.textContent = `Jumlah mahasiswa menilai: ${count} | Rata-rata: ${avg.toFixed(1)}`;

        const rows = filtered.map(e => {
            const tr = document.createElement('tr');
            const cells = [e.student, e.avg ? e.avg.toFixed(1) : '-', e.comment || '-'];
            cells.forEach(text => {
                const td = document.createElement('td');
                td.textContent = text;
                tr.appendChild(td);
            });
            return tr;
        });
        tbody.innerHTML = '';
        rows.forEach(r => tbody.appendChild(r));
    } else {
        section.style.display = 'none';
    }
}

// removed role-specific home feedback and quick-evaluate helpers
