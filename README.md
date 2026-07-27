# AirNav Content Hub

A centralized web-based Content Hub for AirNav Indonesia to manage, organize, and distribute internal information efficiently. 

This project is built using Next.js, Prisma ORM, and MySQL, featuring role-based access control for managing internal content and resources.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Set up your `.env` file with the database configuration.

### Cara 1: Menggunakan File Dump SQL (Sangat Mudah untuk Teman/Tim)
Jika kamu menggunakan XAMPP/phpMyAdmin dan ingin langsung mendapatkan database beserta isinya:
1. Buat database kosong bernama `airnav` di phpMyAdmin (atau MySQL CLI).
2. Import file `database_dump.sql` yang ada di root folder proyek ini ke dalam database `airnav`.
3. Selesai! Semua tabel dan data *user* (termasuk password) otomatis masuk.

### Cara 2: Menggunakan Prisma CLI
Jika kamu ingin membuat ulang *schema* dari awal:
```bash
npx prisma db push
npx prisma db seed
```

Lalu, jalankan *development server*:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
