# School Attendance System (Antigravity-KKA)

A modern School Attendance System built with **Laravel 10+** (Backend) and **React + Vite** (Frontend).

## 🚀 Features

- **Authentication**: Secure Login with email & password (Sanctum).
- **Dashboard**: Overview of system status.
- **Attendance Input**:
  - Select Class (Dynamic Dropdown).
  - Select Student (Filtered by Class).
  - Record status: Hadir, Sakit, Izin, Alpha.
- **Modern UI**: Styled with Tailwind CSS v4 and responsive design.

---

## 🛠️ Prerequisites

Ensure you have the following installed:

- **PHP** >= 8.1
- **Composer**
- **Node.js** & **npm**
- **MySQL** (or MariaDB)

---

## ⚙️ Installation Guide

### 1. Backend Setup (Laravel)

Navigate to the backend directory:

```bash
cd Antigravity-KKA/02_Backend
```

Install PHP dependencies:

```bash
composer install
composer require laravel/sanctum
```

Setup Environment keys:

```bash
cp .env.example .env
php artisan key:generate
```

Configure your Database in `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=school_attendance
DB_USERNAME=root
DB_PASSWORD=
```

_(Make sure to create the database `school_attendance` in your MySQL server)_

Run Migrations (Create Tables):

```bash
php artisan migrate
```

Start the Server:

```bash
php artisan serve
```

The Backend will run at `http://localhost:8000`.

---

### 2. Frontend Setup (React)

Open a new terminal and navigate to the frontend directory:

```bash
cd Antigravity-KKA/01_Frontend
```

Install Node dependencies (including Tailwind v4 adapter):

```bash
npm install
npm install @tailwindcss/postcss
```

Start the Development Server:

```bash
npm run dev
```

The Frontend will run at `http://localhost:5173`.

---

## 📖 Component Usage

### Login

- Access at `/login`.
- Requires a valid User account (see `ADMIN_GUIDE.md` to create one).

### Attendance Input

- Access at `/presensi/input`.
- **Class Dropdown**: Fetches classes from the database.
- **Student Dropdown**: Updates dynamically based on the selected class.
- **Status**: Radio buttons for attendance status.
- **Submit**: Sends data to the backend.

---

## 📚 Administrative Tasks

For instructions on how to:

- **Create an Admin User**
- **Add Classes & Students**
- **Manage Database**

👉 **Please read [ADMIN_GUIDE.md](./ADMIN_GUIDE.md)**.

---

## 🔧 API Endpoints

- `POST /api/login` - Authenticate user.
- `GET /api/classes` - Get all classes.
- `GET /api/students?class_id={id}` - Get students by class.
- `POST /api/attendance` - Store attendance record.
