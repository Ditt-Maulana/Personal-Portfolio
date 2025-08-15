# Portfolio Next.js

Portfolio modern yang dibangun dengan Next.js, TypeScript, Tailwind CSS, dan Framer Motion. Portfolio ini menampilkan proyek, keahlian, dan informasi kontak dengan desain yang elegan dan responsif.

## 🚀 Fitur

- **Modern Design**: Desain yang elegan dengan tema gelap dan aksen fuchsia
- **Responsive**: Optimal di semua ukuran layar (desktop, tablet, mobile)
- **Animasi**: Animasi smooth menggunakan Framer Motion
- **TypeScript**: Type safety untuk pengembangan yang lebih aman
- **Tailwind CSS**: Styling yang konsisten dan mudah dikustomisasi
- **Component-Based**: Arsitektur komponen yang modular dan dapat digunakan kembali

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Font Awesome
- **Deployment**: Vercel (recommended)

## 📦 Instalasi

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd portfolio-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   ```
   http://localhost:3000
   ```

## 🏗️ Struktur Proyek

```
portfolio-nextjs/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   └── sections/            # Page sections
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Projects.tsx
│       ├── Skills.tsx
│       └── Contact.tsx
├── public/                  # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Komponen

### UI Components
- **Button**: Komponen tombol dengan berbagai variant dan ukuran
- **Card**: Komponen card untuk proyek dan skills

### Sections
- **Header**: Navigasi dengan efek scroll
- **Hero**: Section utama dengan animasi aurora
- **About**: Informasi tentang dan statistik
- **Projects**: Grid proyek dengan hover effects
- **Skills**: Grid keahlian dengan icons
- **Contact**: Form kontak dan social links

## 🎯 Kustomisasi

### Mengubah Konten
1. Edit data di masing-masing komponen section
2. Update informasi kontak di `Contact.tsx`
3. Tambah/hapus proyek di `Projects.tsx`
4. Modifikasi skills di `Skills.tsx`

### Mengubah Styling
1. Edit `tailwind.config.js` untuk tema
2. Modifikasi `app/globals.css` untuk custom styles
3. Update komponen UI untuk konsistensi

### Mengubah Animasi
1. Edit motion props di komponen Framer Motion
2. Sesuaikan timing dan easing
3. Tambah animasi scroll trigger

## 📱 Responsive Design

Portfolio ini responsive dengan breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)
1. Push code ke GitHub
2. Connect repository di Vercel
3. Deploy otomatis

### Manual Build
```bash
npm run build
npm start
```

## 📄 Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Kontribusi

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Kontak

- **Email**: gaharu0473@.com
- **WhatsApp**: +62 852-9076-2822
- **Location**: Semarang, Indonesia

## 📄 Lisensi

MIT License - lihat file LICENSE untuk detail.

---

Dibuat dengan ❤️ oleh Aditya Iman Maulana 