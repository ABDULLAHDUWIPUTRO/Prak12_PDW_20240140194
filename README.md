# Portfolio — Abdullah Duwiputro

> **Praktikum 12 | Kelas D | NIM 20240140194**

Website portfolio personal yang dibangun menggunakan React + Vite + Tailwind CSS.

---

## 🚀 Tech Stack

| Teknologi | Versi | Keterangan |
|-----------|-------|------------|
| React | ^18.2.0 | UI Library |
| Vite | ^5.1.0 | Build Tool |
| Tailwind CSS | ^3.4.1 | Utility-first CSS |
| React Router DOM | ^6.22.0 | Client-side Routing |

---

## 📁 Struktur Project

```
portfolio-abdullah/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigasi responsif dengan aktif state
│   │   ├── Hero.jsx         # Halaman utama dengan typewriter effect
│   │   ├── About.jsx        # Informasi diri
│   │   ├── Skills.jsx       # Skill bars & tech stack
│   │   ├── Projects.jsx     # Grid project dengan filter
│   │   ├── Contact.jsx      # Form kontak & social links
│   │   └── Footer.jsx       # Footer
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles + Tailwind
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✨ Fitur

- **Responsive Design** — Mobile-first, tampil sempurna di semua ukuran layar
- **Typewriter Effect** — Animasi teks berganti otomatis di Hero section
- **Active Navbar** — Highlight menu sesuai section yang sedang dilihat
- **Project Filter** — Filter project berdasarkan kategori
- **Contact Form** — Form kontak dengan validasi dan feedback
- **Smooth Scroll** — Navigasi antar section yang halus
- **Dark Theme** — Tema gelap modern dengan aksen oranye

---

## 📸 Screenshots

### Hero Section
![Hero](./screenshots/hero.png)

### About Section
![About](./screenshots/about.png)

### Skills Section
![Skills](./screenshots/skills.png)

### Projects Section
![Projects](./screenshots/projects.png)

### Contact Section
![Contact](./screenshots/contact.png)

---

## 🛠️ Cara Menjalankan

```bash
# 1. Clone repository
git clone https://github.com/username/portfolio-abdullah.git

# 2. Masuk ke direktori project
cd portfolio-abdullah

# 3. Install dependencies
npm install

# 4. Jalankan development server
npm run dev

# 5. Build untuk production
npm run build
```

Buka browser dan akses: `http://localhost:5173`

---

## 📌 Informasi Mahasiswa

| | |
|---|---|
| **Nama** | Abdullah Duwiputro |
| **NIM** | 20240140194 |
| **Kelas** | D |
| **Mata Kuliah** | Praktikum Pemrograman Web |
| **Tugas** | Praktikum 12 |
| **Tema** | Portfolio Page |

---

*Dibuat dengan ❤️ menggunakan React + Vite + Tailwind CSS*
