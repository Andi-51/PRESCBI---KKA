# 📚 Buku Panduan Pengguna Sistem Kehadiran Sekolah (KKA)

> **Panduan Lengkap untuk Non-Programmer**  
> Dokumen ini menjelaskan struktur dan fungsi setiap bagian dari sistem dengan bahasa yang mudah dipahami.

---

## 📖 Daftar Isi

1. [Pengenalan Sistem](#pengenalan-sistem)
2. [Struktur Project Utama](#struktur-project-utama)
3. [Bagian Frontend (Tampilan)](#bagian-frontend-tampilan)
4. [Bagian Backend (Server)](#bagian-backend-server)
5. [File Konfigurasi Penting](#file-konfigurasi-penting)
6. [Glossary (Kamus Istilah)](#glossary-kamus-istilah)

---

## 🎯 Pengenalan Sistem

**Sistem Kehadiran Sekolah (Antigravity-KKA)** adalah aplikasi web modern untuk mencatat kehadiran siswa di sekolah. Sistem ini terdiri dari dua bagian utama:

1. **Frontend (01_Frontend)** - Bagian yang dilihat dan digunakan pengguna (tampilan website)
2. **Backend (02_Backend)** - Bagian yang memproses data di server (mesin pengolah data)

### Fitur Utama Sistem:

- ✅ Login aman untuk admin/guru
- ✅ Dashboard ringkasan sistem
- ✅ Input kehadiran siswa (Hadir, Sakit, Izin, Alpha)
- ✅ Pemilihan kelas dan siswa secara dinamis
- ✅ Tampilan modern dan responsif

---

## 🏗️ Struktur Project Utama

```
Antigravity-KKA/
├── 01_Frontend/          # Bagian tampilan (yang dilihat user)
├── 02_Backend/           # Bagian server (pengolah data)
├── README.md             # Panduan instalasi teknis (untuk programmer)
└── ADMIN_GUIDE.md        # Panduan admin (mengelola database)
```

### 📄 File-File di Root (Akar Project)

#### **README.md**

- **Fungsi**: Panduan instalasi dan setup awal sistem
- **Isi**: Langkah-langkah teknis untuk menjalankan aplikasi (untuk programmer)
- **Kapan digunakan**: Saat pertama kali install atau troubleshooting

#### **ADMIN_GUIDE.md**

- **Fungsi**: Panduan untuk membuat user admin dan mengisi data
- **Isi**: Cara membuat akun login, menambah kelas, dan siswa
- **Kapan digunakan**: Saat setup awal atau menambah data baru

---

## 🎨 Bagian Frontend (Tampilan)

> **Lokasi**: `01_Frontend/`  
> **Teknologi**: React.js + Vite (framework JavaScript modern)  
> **Fungsi**: Menampilkan halaman web yang interaktif untuk pengguna

### 📂 Struktur Folder Frontend

```
01_Frontend/
├── src/                  # Kode sumber aplikasi
├── public/               # File statis (gambar, icon)
├── node_modules/         # Library pihak ketiga (jangan disentuh!)
├── package.json          # Daftar library yang digunakan
├── index.html            # File HTML utama
├── vite.config.js        # Konfigurasi Vite
└── tailwind.config.js    # Konfigurasi styling Tailwind CSS
```

---

### 📁 Detail File Frontend

#### **index.html**

- **Fungsi**: Halaman HTML utama yang pertama kali dimuat browser
- **Isi**: Template dasar dengan `<div id="root">` sebagai tempat React merender aplikasi
- **Catatan**: File ini jarang diubah

#### **package.json**

- **Fungsi**: Daftar semua library/dependency yang dibutuhkan aplikasi
- **Isi**:
  - Nama dan versi library (React, Axios, Tailwind, dll)
  - Script untuk menjalankan aplikasi (`npm run dev`)
- **Kapan diubah**: Saat menambah library baru (biasanya otomatis oleh `npm`)

#### **package-lock.json**

- **Fungsi**: Mengunci versi library agar konsisten
- **Catatan**: File ini **otomatis dibuat** oleh npm, jangan edit manual!

#### **vite.config.js**

- **Fungsi**: Konfigurasi Vite (build tool yang membuat aplikasi berjalan cepat)
- **Isi**: Pengaturan port, proxy, dan plugin
- **Catatan**: Biasanya tidak perlu diubah

#### **tailwind.config.js**

- **Fungsi**: Konfigurasi TailwindCSS (framework untuk styling/tampilan)
- **Isi**: Tema warna, font, dan ukuran yang digunakan
- **Kapan diubah**: Saat ingin mengubah tema warna aplikasi

#### **postcss.config.js**

- **Fungsi**: Konfigurasi PostCSS (processor untuk CSS)
- **Isi**: Plugin Tailwind dan Autoprefixer
- **Catatan**: File konfigurasi teknis, jarang diubah

#### **eslint.config.js**

- **Fungsi**: Aturan penulisan kode JavaScript agar konsisten dan rapi
- **Isi**: Rules untuk menjaga kualitas kode
- **Catatan**: Untuk programmer, bisa diabaikan oleh non-programmer

#### **.gitignore**

- **Fungsi**: Daftar file/folder yang **tidak** diupload ke Git (version control)
- **Isi**: `node_modules/`, `.env`, dll
- **Alasan**: File-file ini terlalu besar atau berisi data sensitif

---

### 📁 Folder `src/` (Kode Utama Frontend)

```
src/
├── assets/               # Gambar, icon, font
├── pages/                # Halaman-halaman aplikasi
├── utils/                # Fungsi pembantu (helper functions)
├── App.jsx               # Komponen utama aplikasi
├── App.css               # Styling untuk App.jsx
├── main.jsx              # Entry point (pintu masuk aplikasi)
└── index.css             # CSS global
```

#### **main.jsx**

- **Fungsi**: File pertama yang dijalankan saat aplikasi dimulai
- **Isi**: Merender komponen `App` ke HTML
- **Analogi**: Seperti tombol "ON" pada aplikasi

#### **App.jsx**

- **Fungsi**: Komponen induk yang mengatur routing (navigasi halaman)
- **Isi**: Definisi halaman apa saja yang ada (Login, Dashboard, Input Presensi)
- **Analogi**: Seperti peta yang mengarahkan user ke halaman mana

#### **App.css & index.css**

- **Fungsi**: File styling (mengatur tampilan)
- **Perbedaan**:
  - `index.css`: Styling global untuk seluruh aplikasi
  - `App.css`: Styling khusus untuk komponen App

---

### 📁 Folder `src/pages/` (Halaman-Halaman)

```
pages/
├── Login.jsx             # Halaman login
├── Dashboard.jsx         # Halaman dashboard (setelah login)
└── InputPresensi.jsx     # Halaman input kehadiran siswa
```

#### **Login.jsx**

- **Fungsi**: Halaman untuk admin/guru login
- **Fitur**: Form email dan password
- **Alur**: Setelah login berhasil → diarahkan ke Dashboard

#### **Dashboard.jsx**

- **Fungsi**: Halaman utama setelah login
- **Isi**: Ringkasan sistem (total kelas, siswa, dll)
- **Analogi**: Seperti halaman "Home" di HP

#### **InputPresensi.jsx**

- **Fungsi**: Halaman untuk mencatat kehadiran siswa
- **Fitur**:
  - Dropdown pilih kelas
  - Dropdown pilih siswa (otomatis filter berdasarkan kelas)
  - Radio button status (Hadir, Sakit, Izin, Alpha)
  - Tombol submit

---

### 📁 Folder `src/utils/` (Fungsi Pembantu)

```
utils/
└── api.js                # Fungsi untuk komunikasi dengan backend
```

#### **api.js**

- **Fungsi**: Berisi kode untuk mengirim/menerima data dari server
- **Isi**: Fungsi login, fetch kelas, fetch siswa, submit presensi
- **Teknologi**: Menggunakan Axios (library HTTP client)
- **Analogi**: Seperti kurir yang mengambil/mengirim paket ke gudang (server)

---

### 📁 Folder `public/` (File Statis)

```
public/
└── logo.png              # Logo sekolah/aplikasi
```

- **Fungsi**: Menyimpan file yang **tidak berubah** (gambar, icon, favicon)
- **Catatan**: File di sini bisa diakses langsung via URL

---

### 📁 Folder `node_modules/` ⚠️

- **Fungsi**: Menyimpan semua library pihak ketiga yang diinstall
- **Isi**: Ribuan folder (React, Axios, Vite, dll)
- **⚠️ JANGAN DIUBAH/DIHAPUS MANUAL!**
- **Cara Install**: Jalankan `npm install` (otomatis download semua library)

---

## 🔧 Bagian Backend (Server)

> **Lokasi**: `02_Backend/`  
> **Teknologi**: Laravel 10+ (framework PHP populer)  
> **Fungsi**: Mengelola database, autentikasi, dan logika bisnis

### 📂 Struktur Folder Backend

```
02_Backend/
├── app/                  # Kode logika aplikasi
├── config/               # File konfigurasi
├── database/             # Migrasi dan seeders
├── routes/               # Definisi endpoint API
├── public/               # File publik (entry point web)
├── storage/              # File temporary (log, cache, upload)
├── resources/            # File view dan asset
├── vendor/               # Library PHP (seperti node_modules)
├── .env                  # Konfigurasi database & environment
├── artisan               # CLI Laravel
└── composer.json         # Daftar library PHP
```

---

### 📁 Detail File Backend

#### **artisan**

- **Fungsi**: Command-line tool Laravel (untuk menjalankan perintah)
- **Contoh perintah**:
  - `php artisan serve` → Menjalankan server
  - `php artisan migrate` → Membuat tabel database
  - `php artisan tinker` → Masuk ke console interaktif PHP

#### **composer.json**

- **Fungsi**: Daftar library PHP yang digunakan (seperti `package.json` di Node.js)
- **Isi**: Laravel, Sanctum (autentikasi), dll
- **Catatan**: Install library dengan `composer install`

#### **composer.lock**

- **Fungsi**: Mengunci versi library agar konsisten
- **Catatan**: Otomatis dibuat oleh Composer, jangan edit manual!

#### **.env**

- **Fungsi**: File konfigurasi **PENTING** untuk database dan environment
- **Isi**:
  ```env
  APP_NAME=School Attendance
  DB_CONNECTION=mysql
  DB_HOST=127.0.0.1
  DB_DATABASE=school_attendance
  DB_USERNAME=root
  DB_PASSWORD=
  ```
- **⚠️ SANGAT PENTING**: File ini berisi data sensitif (password database)
- **Catatan**: File ini **TIDAK** di-upload ke Git (ada di `.gitignore`)

#### **.env.example**

- **Fungsi**: Template untuk `.env` (tanpa data sensitif)
- **Penggunaan**: Saat setup baru, copy file ini jadi `.env` lalu isi data sebenarnya

---

### 📁 Folder `app/` (Logika Aplikasi)

```
app/
├── Http/                 # Controller dan Middleware
├── Models/               # Model database (representasi tabel)
├── Providers/            # Service provider Laravel
├── Actions/              # Custom action classes
└── Concerns/             # Trait yang bisa dipakai ulang
```

#### **app/Http/Controllers/**

- **Fungsi**: Mengatur logika bisnis untuk setiap endpoint API
- **Contoh file**:
  - `AuthController.php` → Mengatur login/logout
  - `AttendanceController.php` → Mengatur input presensi
  - `ClassController.php` → Mengatur data kelas
  - `StudentController.php` → Mengatur data siswa
- **Analogi**: Seperti "resepsionis" yang menerima request dan memberikan response

#### **app/Models/**

- **Fungsi**: Representasi tabel database dalam bentuk class PHP
- **Contoh file**:
  - `User.php` → Model untuk tabel users
  - `Class.php` → Model untuk tabel classes
  - `Student.php` → Model untuk tabel students
  - `Attendance.php` → Model untuk tabel attendances
- **Analogi**: Seperti "blueprint" atau "skema" dari tabel database

#### **app/Providers/**

- **Fungsi**: Mendaftarkan service dan konfigurasi Laravel
- **File utama**:
  - `AppServiceProvider.php` → Service provider utama
  - `RouteServiceProvider.php` → Mengatur routing
- **Catatan**: File ini jarang diubah, hanya untuk konfigurasi tingkat lanjut

---

### 📁 Folder `database/` (Database)

```
database/
├── migrations/           # Blueprint untuk membuat tabel
├── seeders/              # Data dummy untuk testing
└── factories/            # Factory untuk generate data palsu
```

#### **database/migrations/**

- **Fungsi**: File-file untuk membuat struktur tabel database
- **Contoh file**:
  - `2024_01_01_create_users_table.php` → Membuat tabel users
  - `2024_01_02_create_classes_table.php` → Membuat tabel classes
  - `2024_01_03_create_students_table.php` → Membuat tabel students
  - `2024_01_04_create_attendances_table.php` → Membuat tabel attendances
- **Cara menjalankan**: `php artisan migrate`
- **Analogi**: Seperti "denah rumah" sebelum rumah dibangun

#### **database/seeders/**

- **Fungsi**: Mengisi data awal ke database (untuk testing atau setup)
- **Contoh file**:
  - `ClassSeeder.php` → Mengisi data kelas
  - `StudentSeeder.php` → Mengisi data siswa
- **Cara menjalankan**: `php artisan db:seed --class=ClassSeeder`

#### **database/factories/**

- **Fungsi**: Generate data palsu secara otomatis untuk testing
- **Penggunaan**: Biasanya oleh programmer saat development

---

### 📁 Folder `routes/` (Routing/Jalur API)

```
routes/
├── api.php               # Endpoint API untuk frontend
├── web.php               # Route untuk halaman web
├── console.php           # Custom command console
└── settings.php          # Route khusus settings
```

#### **routes/api.php**

- **Fungsi**: Mendefinisikan **semua endpoint API** yang bisa diakses frontend
- **Contoh endpoint**:
  ```php
  POST   /api/login              → Login user
  GET    /api/classes            → Ambil semua kelas
  GET    /api/students?class_id=1 → Ambil siswa berdasarkan kelas
  POST   /api/attendance         → Simpan data kehadiran
  ```
- **Analogi**: Seperti "menu restoran" yang menentukan apa saja yang bisa dipesan

#### **routes/web.php**

- **Fungsi**: Route untuk halaman web (jika ada halaman HTML dari Laravel)
- **Catatan**: Dalam project ini jarang dipakai karena pakai React di frontend

---

### 📁 Folder `public/` (Entry Point)

```
public/
├── index.php             # Entry point aplikasi Laravel
├── favicon.ico           # Icon website
└── logo.svg              # Logo aplikasi
```

#### **public/index.php**

- **Fungsi**: File pertama yang dieksekusi saat server menerima request
- **Catatan**: File ini **JANGAN DIUBAH**, inti dari Laravel

---

### 📁 Folder `storage/` (Penyimpanan)

```
storage/
├── app/                  # File upload dari user
├── framework/            # Cache dan session Laravel
└── logs/                 # File log error
```

- **Fungsi**: Menyimpan file temporary, cache, dan log
- **Penting**: `storage/logs/laravel.log` → File untuk cek error jika ada bug
- **Catatan**: Folder ini harus **writable** (bisa ditulis) oleh server

---

### 📁 Folder `config/` (Konfigurasi)

```
config/
├── app.php               # Konfigurasi umum aplikasi
├── database.php          # Konfigurasi database
├── auth.php              # Konfigurasi autentikasi
├── cors.php              # Konfigurasi CORS (akses dari domain lain)
└── sanctum.php           # Konfigurasi Laravel Sanctum (API token)
```

- **Fungsi**: Semua file konfigurasi sistem
- **Catatan**: Jarang diubah manual, biasanya pakai `.env`

---

### 📁 Folder `vendor/` ⚠️

- **Fungsi**: Menyimpan semua library PHP pihak ketiga
- **⚠️ JANGAN DIUBAH/DIHAPUS MANUAL!**
- **Cara Install**: Jalankan `composer install`

---

## ⚙️ File Konfigurasi Penting

### Frontend

| File                 | Fungsi                           |
| -------------------- | -------------------------------- |
| `package.json`       | Daftar library JavaScript        |
| `vite.config.js`     | Konfigurasi build tool Vite      |
| `tailwind.config.js` | Konfigurasi styling Tailwind     |
| `.gitignore`         | File yang tidak di-upload ke Git |

### Backend

| File            | Fungsi                                                 |
| --------------- | ------------------------------------------------------ |
| `.env`          | **PALING PENTING** - Konfigurasi database & secret key |
| `composer.json` | Daftar library PHP                                     |
| `phpunit.xml`   | Konfigurasi testing                                    |
| `.gitignore`    | File yang tidak di-upload ke Git                       |

---

## 📊 Glossary (Kamus Istilah)

| Istilah          | Penjelasan                                                  |
| ---------------- | ----------------------------------------------------------- |
| **Frontend**     | Bagian aplikasi yang dilihat user (tampilan website)        |
| **Backend**      | Bagian aplikasi yang memproses data di server               |
| **API**          | Jembatan komunikasi antara frontend dan backend             |
| **Endpoint**     | Alamat URL untuk mengakses data tertentu di API             |
| **Migration**    | File untuk membuat/mengubah struktur tabel database         |
| **Seeder**       | File untuk mengisi data awal ke database                    |
| **Model**        | Representasi tabel database dalam bentuk class              |
| **Controller**   | Logika bisnis yang mengatur request dan response            |
| **Route**        | Jalur/alamat yang mendefinisikan endpoint API               |
| **Component**    | Bagian kecil UI yang bisa dipakai ulang (di React)          |
| **npm**          | Package manager untuk JavaScript (install library)          |
| **Composer**     | Package manager untuk PHP (install library)                 |
| **Vite**         | Build tool modern untuk project JavaScript                  |
| **Laravel**      | Framework PHP populer untuk backend                         |
| **React**        | Library JavaScript untuk membuat UI interaktif              |
| **Tailwind CSS** | Framework CSS untuk styling cepat                           |
| **Sanctum**      | Library Laravel untuk autentikasi API                       |
| **CORS**         | Cross-Origin Resource Sharing (izin akses dari domain lain) |
| **.env**         | File untuk menyimpan konfigurasi sensitif                   |
| **Artisan**      | CLI tool Laravel untuk menjalankan command                  |

---

## 🚀 Alur Kerja Sistem

```mermaid
graph TB
    A[User buka browser] --> B[Frontend React dimuat]
    B --> C[User login via form]
    C --> D[Request dikirim ke Backend API]
    D --> E[Backend cek database]
    E --> F{Login valid?}
    F -->|Ya| G[Backend kirim token]
    F -->|Tidak| H[Kirim error]
    G --> I[Frontend simpan token]
    I --> J[User akses halaman Input Presensi]
    J --> K[Frontend fetch data kelas dari API]
    K --> L[Backend query database]
    L --> M[Backend kirim data kelas]
    M --> N[User pilih kelas]
    N --> O[Frontend fetch siswa berdasarkan kelas]
    O --> P[Backend filter siswa dari database]
    P --> Q[User pilih siswa dan mengubah status]
    Q --> R[Frontend submit data]
    R --> S[Backend simpan ke tabel attendances]
    S --> T[Backend kirim konfirmasi success]
```

---

## 📌 Catatan Penting untuk Non-Programmer

> [!IMPORTANT]
> **File yang TIDAK BOLEH dihapus atau diubah sembarangan:**
>
> - `node_modules/` (Frontend)
> - `vendor/` (Backend)
> - `.env` (Backend) - Kecuali tahu yang diubah
> - `composer.lock` dan `package-lock.json`
> - `public/index.php` (Backend)

> [!TIP]
> **Jika ingin menambah data (kelas, siswa, user):**
>
> - Baca file `ADMIN_GUIDE.md`
> - Gunakan `php artisan tinker` atau seeder
> - **JANGAN** edit database manual via PHPMyAdmin (untuk password)

> [!WARNING]
> **Jika ada error:**
>
> - Cek file `storage/logs/laravel.log` (Backend)
> - Cek console browser (F12) untuk error Frontend
> - Pastikan `.env` sudah benar (terutama database)

> [!CAUTION]
> **Backup Penting:**
>
> - Selalu backup file `.env` sebelum update
> - Backup database secara berkala
> - Jangan upload `.env` ke GitHub (sudah ada di `.gitignore`)

---

**Versi Dokumen**: 1.0  
**Terakhir Diperbarui**: Januari 2026  
**Dibuat untuk**: Non-Programmer dan User Umum
