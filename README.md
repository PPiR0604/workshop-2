# 🚀 Next.js Learning Platform

Platform pembelajaran interaktif untuk menguasai **Next.js** dengan fokus pada **Frontend Development**. Proyek ini dirancang untuk membantu Anda memahami konsep-konsep penting Next.js melalui contoh kode yang interaktif dan hands-on.

## 📚 Isi Pembelajaran

Proyek ini mencakup 4 topik pembelajaran utama:

### 1. **📍 Routing** (`/examples/routing`)
- Memahami sistem routing berbasis file di Next.js
- Dynamic routes dengan parameter `[id]`
- Nested routes dan route organization
- Link component untuk navigasi tanpa full page reload

**File relevan:**
- `src/app/examples/routing/page.tsx` - Halaman utama Routing
- `src/app/examples/routing/[id]/page.tsx` - Contoh dynamic routes

### 2. **⚛️ Components** (`/examples/components`)
- Membuat functional components yang reusable
- Props dan TypeScript untuk type safety
- Component composition patterns
- Best practices dalam component design

**File relevan:**
- `src/components/Card.tsx` - Komponen Card reusable
- `src/components/Button.tsx` - Komponen Button dengan varian
- `src/components/Header.tsx` - Header komponen dengan navigasi
- `src/app/examples/components/page.tsx` - Showcase components

### 3. **🎨 Styling** (`/examples/styling`)
- Styling dengan Tailwind CSS (utility-first approach)
- Responsive design dengan breakpoints
- Custom components dengan Tailwind
- Typography dan spacing utilities

**File relevan:**
- `src/app/globals.css` - Global styles
- `postcss.config.mjs` - PostCSS configuration
- `tailwind.config.ts` - Tailwind configuration

### 4. **⚡ State Management** (`/examples/state-management`)
- React Hooks: `useState` untuk state management
- Handling form inputs
- Complex state dengan array dan objects
- Practical example: Todo List aplikasi

**File relevan:**
- `src/app/examples/state-management/page.tsx` - State management contoh

## 🛠️ Tech Stack

- **Framework**: Next.js 15+ dengan App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Linting**: ESLint
- **Package Manager**: npm

## 📁 Struktur Proyek

```
workshop-2/
├── src/
│   ├── app/
│   │   ├── examples/
│   │   │   ├── routing/
│   │   │   │   ├── page.tsx              # Routing intro
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx          # Dynamic route
│   │   │   ├── components/
│   │   │   │   └── page.tsx              # Component examples
│   │   │   ├── styling/
│   │   │   │   └── page.tsx              # Styling examples
│   │   │   └── state-management/
│   │   │       └── page.tsx              # State management examples
│   │   ├── layout.tsx                    # Root layout
│   │   ├── page.tsx                      # Home page
│   │   └── globals.css                   # Global styles
│   └── components/
│       ├── Header.tsx                    # Header navigation
│       ├── Card.tsx                      # Card component
│       └── Button.tsx                    # Button component
├── public/                               # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🚀 Memulai

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Development Server
```bash
npm run dev
```

Development server akan berjalan di [http://localhost:3000](http://localhost:3000)

### 3. Edit Files
- Buka folder `src/` untuk mulai mengedit
- Perubahan akan langsung terlihat di browser (Fast Refresh)

## 📖 Panduan Pembelajaran

### Langkah 1: Pahami Routing
1. Buka [http://localhost:3000/examples/routing](http://localhost:3000/examples/routing)
2. Pelajari konsep routing di Next.js
3. Coba klik link ke dynamic route
4. Edit file `src/app/examples/routing/page.tsx` dan lihat perubahannya

### Langkah 2: Pelajari Components
1. Buka [http://localhost:3000/examples/components](http://localhost:3000/examples/components)
2. Lihat berbagai contoh components
3. Edit `src/components/Card.tsx` dan `src/components/Button.tsx`
4. Coba membuat komponen baru di folder `src/components/`

### Langkah 3: Master Styling
1. Buka [http://localhost:3000/examples/styling](http://localhost:3000/examples/styling)
2. Pelajari Tailwind CSS utilities
3. Coba edit class names dan lihat perubahan styling
4. Buka [tailwindcss.com](https://tailwindcss.com) untuk referensi lengkap

### Langkah 4: Kelola State
1. Buka [http://localhost:3000/examples/state-management](http://localhost:3000/examples/state-management)
2. Interaksi dengan contoh Counter, Input, dan Todo List
3. Edit `src/app/examples/state-management/page.tsx`
4. Coba tambahkan fitur baru seperti filtering todos

## 🎯 Key Concepts

### File-Based Routing
Setiap folder dengan file `page.tsx` menjadi route:
- `src/app/page.tsx` → `/`
- `src/app/about/page.tsx` → `/about`
- `src/app/blog/[id]/page.tsx` → `/blog/123`

### Server vs Client Components
- **Server Components** (default) - Render di server, aman untuk secrets
- **Client Components** - Gunakan `'use client'` untuk React hooks

Contoh:
```tsx
'use client'; // Wajib untuk state management

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### Tailwind CSS
Utility-first CSS framework yang memudahkan styling:
```tsx
<div className="bg-blue-500 p-4 rounded-lg shadow-lg">
  Content
</div>
```

### TypeScript
Type safety untuk props dan state:
```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export default function Button({ variant = 'primary', size = 'md', children }: ButtonProps) {
  // ...
}
```

## 🧪 Testing Perubahan

Setiap kali Anda edit file:
1. Simpan file (Ctrl+S)
2. Browser akan auto-refresh dengan perubahan
3. Jika ada error, lihat di terminal atau browser console

## 📚 Resource Tambahan

- **Next.js Docs**: https://nextjs.org/docs
- **Next.js Learn**: https://nextjs.org/learn
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React Docs**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs

## 💡 Tips Belajar

1. **Praktik Langsung**: Jangan hanya membaca, praktikkan setiap contoh
2. **Eksperimen**: Modifikasi kode dan lihat hasilnya
3. **Baca Dokumentasi**: Buka docs resmi untuk detail lebih lanjut
4. **Buat Proyek**: Setelah dasar, buat proyek pribadi
5. **Konsisten**: Belajar sedikit setiap hari lebih baik dari sekaligus banyak

## 🔗 Navigasi Cepat

- [Home](http://localhost:3000)
- [Routing Examples](http://localhost:3000/examples/routing)
- [Components Examples](http://localhost:3000/examples/components)
- [Styling Examples](http://localhost:3000/examples/styling)
- [State Management Examples](http://localhost:3000/examples/state-management)

## 📝 Catatan

- Ini adalah proyek pembelajaran yang fokus pada **frontend saja**
- Tidak ada backend API dalam proyek ini
- Gunakan ini sebagai fondasi sebelum mempelajari API routes atau databases
- Semua komentar dalam kode ditulis dalam Bahasa Indonesia

## 🎓 Struktur Pembelajaran Direkomendasikan

```
Minggu 1: Routing Fundamentals
  ├── File-based routing
  ├── Dynamic routes
  └── Link navigation

Minggu 2: Components & Props
  ├── Functional components
  ├── Props & TypeScript
  └── Component composition

Minggu 3: Styling & Layout
  ├── Tailwind CSS basics
  ├── Responsive design
  └── Component styling

Minggu 4: State Management
  ├── useState hook
  ├── Form handling
  └── Complex state
```

---

Selamat belajar! 🚀 Happy coding!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
