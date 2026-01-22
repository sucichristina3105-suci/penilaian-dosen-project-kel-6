# ACADEMICROBE - Aplikasi Penilaian Dosen

Aplikasi web modern untuk pengelolaan penilaian siswa oleh dosen. Dibangun dengan HTML, CSS, dan JavaScript.

## 🎯 Fitur

### 1. **Login & Authentication**
- Form login yang aman dan modern
- Role-based access (Admin dan Dosen)
- Remember me functionality
- Auto-redirect berdasarkan role pengguna
- Logout functionality

### 2. **Homepage Dashboard**
- Dashboard dengan informasi cepat
- Statistik siswa yang dinilai
- Total tugas yang perlu diperiksa
- Tombol akses cepat ke fitur utama

### 3. **Assessment Form (Formulir Penilaian)**
- Pemilihan mata kuliah dan kelas
- Pemilihan jenis penilaian (UTS, UAS, Tugas, Quiz)
- Pencarian siswa berdasarkan NIM/Nama
- Input nilai dengan validasi (max 100)
- Kolom catatan untuk setiap siswa
- Validasi nilai otomatis

### 4. **Assessment History (Riwayat Penilaian)**
- Tabel data penilaian yang telah disimpan
- Filter berdasarkan:
  - Tahun akademik
  - Semester
  - Mata kuliah
  - Jenis penilaian
- Pencarian siswa
- Export data ke Excel/PDF

### 5. **Admin Dashboard**
- Statistik sistem (total user, course)
- Average global grade
- Grafik aktivitas penilaian
- User management
- Master data management
- System activity log

## 🎨 Desain

- **Modern & Clean**: Desain minimalis dan profesional
- **Responsive**: Dapat diakses di berbagai ukuran layar
- **User-friendly**: Navigasi yang mudah dan intuitif
- **Color Scheme**:
  - Header: Dark Blue (#1e3a8a)
  - Primary Buttons: Orange Gradient (#ff6b6b to #ff8e53)
  - Background: Purple Gradient (#667eea to #764ba2)
  - Cards: White dengan shadow

## 📁 Struktur File

```
├── login.html               # Halaman login
├── index.html               # Halaman utama (Homepage)
├── assessment-form.html     # Formulir input penilaian
├── assessment-history.html  # Riwayat penilaian
├── admin-dashboard.html     # Dashboard admin
├── styles.css               # Styling aplikasi
├── script.js                # JavaScript functions
└── README.md                # Dokumentasi

```

## 🚀 Cara Menggunakan

1. **Login ke Aplikasi**
   - Buka file `login.html` di browser Anda
   - Gunakan credentials berikut untuk login:
     - **Admin**: Username: `admin`, Password: `admin123`
     - **Dosen**: Username: `dosen`, Password: `dosen123`
   - Setelah login berhasil, Anda akan diarahkan ke dashboard sesuai role

3. **Input Assessment**
   - Klik tombol "Input New Assessment" atau pilih "Assessment Form" dari menu
   - Pilih mata kuliah dan jenis penilaian
   - Masukkan nilai siswa (max 100)
   - Tambahkan catatan jika diperlukan
   - Klik "Save Assessment"

4. **Lihat Riwayat**
   - Klik "Assessment History" dari menu
   - Gunakan filter untuk mencari data tertentu
   - Klik "Export to Excel/PDF" untuk mengunduh data

5. **Admin Dashboard**
   - Akses dashboard admin untuk pengelolaan sistem
   - Kelola user, course, dan master data

## 💾 Penyimpanan Data

Aplikasi menggunakan **localStorage** browser untuk menyimpan data penilaian dan informasi user. Data akan tersimpan di browser Anda.

**Catatan**: Data disimpan secara lokal di browser. Untuk produksi, perlu menggunakan database server.

## 🔐 Credentials Login

Aplikasi dilengkapi dengan sistem authentication sederhana menggunakan localStorage:

**Admin Account:**
- Username: `admin`
- Password: `admin123`
- Access: Dashboard Admin + semua fitur

**Dosen Account:**
- Username: `dosen` atau `anton`
- Password: `dosen123` atau `anton123`
- Access: Homepage + Assessment Form + Assessment History

**Catatan**: Untuk keamanan sebenarnya, gunakan backend dengan database dan enkripsi password.

## 🔧 Teknologi

- **HTML5**: Struktur halaman
- **CSS3**: Styling modern dengan gradients dan animations
- **JavaScript**: Interaktivitas dan validasi
- **localStorage**: Penyimpanan data sementara
- **Canvas API**: Grafik aktivitas

## 📱 Responsive Design

Aplikasi dirancang responsif dan dapat berfungsi dengan baik di:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🎯 Validasi

- Nilai tidak boleh lebih dari 100
- Alert otomatis jika nilai melebihi maksimum
- Validasi input form
- Konfirmasi saat menyimpan data

## 🚀 Deployment

Untuk deployment ke production:
1. Upload semua file ke web server
2. Ganti localStorage dengan backend API
3. Tambahkan authentication system
4. Setup database untuk penyimpanan data
5. Configure HTTPS untuk keamanan

## 📝 Lisensi

Aplikasi ini dibuat sebagai proyek tugas kelompok untuk pembelajaran.

---

**Dibuat dengan ❤️ untuk sistem penilaian modern**

