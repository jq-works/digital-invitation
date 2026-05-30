# 🎨 OurBigDay — UI/UX Design System

Panduan lengkap desain sistem untuk produk **OurBigDay** (platform undangan digital).  
Dokumen ini menjadi referensi tunggal (*single source of truth*) untuk semua komponen, token, pola interaksi, dan keputusan desain ke depan.

---

## 📐 Filosofi Desain

> **"Clean, Warm, Purposeful"**

OurBigDay menggunakan pendekatan desain **minimal-modern** dengan sentuhan hangat dari palet oranye. Setiap elemen dirancang untuk:

- **Bersih** — tidak ada elemen dekoratif yang tidak perlu
- **Hangat** — oranye sebagai warna utama menciptakan kesan ramah dan festive sesuai konteks undangan
- **Terarah** — hierarki visual yang jelas memandu pengguna tanpa kebingungan

---

## 🎨 Color Palette

### Primary — Orange

Warna utama brand. Digunakan pada CTA, active state, dan elemen interaktif penting.

| Token | Hex | Tailwind | Penggunaan |
|-------|-----|----------|------------|
| `primary-400` | `#fb923c` | `orange-400` | Gradient start, hover ringan |
| `primary-500` | `#f97316` | `orange-500` | **Default brand color**, icon aktif, CTA |
| `primary-600` | `#ea6d10` | `orange-600` | Hover state tombol |
| `primary-700` | `#c2570c` | `orange-700` | Active/pressed state tombol |

**Shadow oranye** untuk efek depth pada tombol utama:
```
shadow-md shadow-orange-200   → default
shadow-lg shadow-orange-300   → hover
```

### Semantic Colors

| Tujuan | Warna | Tailwind | Hex |
|--------|-------|----------|-----|
| Success / Published | Emerald | `emerald-500` | `#10b981` |
| Success bg | Emerald light | `emerald-200` | `#a7f3d0` |
| Danger / Keluar | Red | `red-500` | `#ef4444` |
| Danger bg hover | Red light | `red-50` | `#fef2f2` |

### Neutral (UI Chrome)

| Token | Tailwind | Hex | Penggunaan |
|-------|----------|-----|------------|
| Background utama | `gray-50` | `#f9fafb` | Page background |
| Surface / Card | `white` | `#ffffff` | Sidebar, topbar, card |
| Border halus | `gray-100` | `#f3f4f6` | Border utama antar section |
| Border medium | `gray-200` | `#e5e7eb` | Border input, pill |
| Icon default | `gray-400` | `#9ca3af` | Icon tidak aktif |
| Teks sekunder | `gray-400` | `#9ca3af` | Label kecil, subtitle |
| Teks body | `gray-500` | `#6b7280` | Nav label, body teks |
| Teks hover | `gray-700` | `#374151` | Nav hover |
| Teks heading | `gray-800` | `#1f2937` | Nama, heading card |
| Teks utama | `gray-900` | `#111827` | Logo teks, heading besar |

---

## 🔤 Tipografi

### Font Family

```css
font-family: 'Poppins', sans-serif;
```

Poppins dipilih karena karakter geometrisnya yang bersih, terasa modern namun tetap bersahabat — sesuai tone OurBigDay.

> **Cara load di Next.js:**
> ```tsx
> // app/layout.tsx
> import { Poppins } from "next/font/google";
> const poppins = Poppins({ subsets: ["latin"], weight: ["400","500","600","700"] });
> ```

### Skala Tipografi

| Level | Size | Weight | Tailwind | Penggunaan |
|-------|------|--------|----------|------------|
| Logo | `20px` | 700 | `text-xl font-bold` | Brand name "OURBIGDAY" |
| Heading | `16px` | 600 | `text-base font-semibold` | Judul halaman |
| Body | `14px` | 500 | `text-sm font-medium` | Nav label, konten |
| Caption | `12px` | 600 | `text-xs font-semibold` | Badge, label status |
| Micro | `11px` | 400 | `text-[11px]` | Email, subtitle kecil |
| Nano | `10px` | 400 | `text-[10px]` | Role user di topbar |

### Tracking & Leading

```
tracking-wide   → digunakan pada logo OURBIGDAY
leading-tight   → digunakan pada teks dua baris (nama + role)
```

---

## 📏 Spacing & Sizing

### Grid Dasar

Seluruh spacing menggunakan kelipatan **4px** (Tailwind default).

| Nilai | px | Tailwind |
|-------|----|----------|
| XS | 4px | `gap-1`, `p-1` |
| SM | 8px | `gap-2`, `p-2` |
| MD | 12px | `gap-3`, `p-3` |
| LG | 16px | `gap-4`, `p-4` |
| XL | 24px | `gap-6`, `p-6` |

### Komponen Sizing

| Komponen | Dimensi |
|----------|---------|
| Topbar height | `h-16` (64px) |
| Sidebar expanded | `w-64` (256px) |
| Sidebar collapsed | `w-20` (80px) |
| Avatar / logo badge | `w-10 h-10` (40px) |
| Toggle button (collapse) | `w-7 h-7` (28px) |
| Switch toggle | `40px × 22px` |
| Switch thumb | `18px × 18px` |
| Icon nav | `20px × 20px` |
| Icon topbar kecil | `13–15px` |

---

## 🔲 Border Radius

OurBigDay menggunakan **rounded-xl** sebagai radius standar, menciptakan tampilan yang modern tanpa terlalu "bubbly".

| Level | Tailwind | px | Penggunaan |
|-------|----------|----|------------|
| Full | `rounded-full` | 50% | Toggle switch, collapse button, badge |
| 2XL | `rounded-2xl` | 16px | Dropdown menu |
| XL | `rounded-xl` | 12px | **Default** — tombol, nav item, avatar, pill |
| LG | `rounded-lg` | 8px | Tooltip |

---

## 🌫️ Shadow

Shadow digunakan **secara hemat** untuk menciptakan hierarki tanpa kebisingan visual.

| Level | Tailwind | Penggunaan |
|-------|----------|------------|
| Subtle | `shadow-sm` | Sidebar, topbar, avatar thumb |
| Medium | `shadow-md` | Logo badge, CTA default, toggle aktif |
| Large | `shadow-xl` | Dropdown menu |
| Brand shadow | `shadow-md shadow-orange-200` | CTA button default |
| Brand shadow hover | `shadow-lg shadow-orange-300` | CTA button hover |
| Neutral shadow | `shadow-xl shadow-gray-200/60` | Dropdown |

---

## ⚡ Transition & Animasi

### Durasi Standar

| Kecepatan | Nilai | Tailwind | Penggunaan |
|-----------|-------|----------|------------|
| Cepat | 150ms | `duration-150` | Warna (hover icon, teks) |
| Normal | 200ms | `duration-200` | Hover state komponen, dropdown fade |
| Sedang | 300ms | `duration-300` | Collapse sidebar, switch toggle, chevron rotate |

### Easing

```
ease-in-out   → transisi width/transform (sidebar collapse, switch thumb)
```

### Pola Animasi yang Digunakan

```tsx
// Sidebar collapse — width + opacity teks
transition-all duration-300 ease-in-out

// Hover warna icon/teks
transition-colors duration-150

// Hover komponen (bg + shadow)
transition-all duration-200

// Chevron rotate saat dropdown buka
transition-transform duration-200
// → rotate-0 | rotate-180

// Switch thumb slide
transition-transform duration-300 ease-in-out
// → translate-x-0 | translate-x-[18px]

// Tooltip fade
transition-opacity duration-200
// → opacity-0 group-hover:opacity-100
```

---

## 🧩 Komponen Library

### 1. Sidebar

**Struktur:**
```
<aside>
  ├── [Toggle Button]        ← kolaps/ekspand, posisi absolute -right-3.5
  ├── [Logo Area]            ← icon + teks "OURBIGDAY"
  ├── <nav>
  │   └── [NavItem] × n     ← icon + label + tooltip (collapsed)
  └── [CTA Button]           ← full / icon-only (collapsed)
```

**State:**
- `collapsed: boolean` — mengontrol lebar dan visibility teks
- `active: NavId` — dari NavContext (shared dengan Topbar)

**Nav Item Anatomy:**
```
[Icon 20px]  [Label text-sm font-medium]

Active   → bg-orange-50, text-orange-500, icon orange-500
Default  → text-gray-500, icon gray-400
Hover    → bg-gray-50, text-gray-700
```

**CTA Button:**
```
Expanded  → full width, icon + teks, bg-orange-500
Collapsed → w-11 h-11 icon-only, rounded-xl
```

---

### 2. Topbar

**Struktur:**
```
<header h-16>
  ├── [Breadcrumb]           ← kiri: ikon home + teks halaman aktif
  └── [Right Group]
      ├── [Publish Toggle]   ← pill dengan switch
      ├── [URL Pill]         ← globe + url + external + copy
      └── [Profile Dropdown] ← avatar + nama + role + chevron
```

**Breadcrumb:**
- Di halaman Home → hanya ikon home oranye
- Di halaman lain → `🏠 / Nama Halaman`
- Separator: `text-gray-300 font-light` `/`

**Publish Toggle Pill:**
```
bg-gray-50 border-gray-200 rounded-xl px-3.5 py-2
├── Label: "Draft" (gray-400) | "Published" (emerald-600)
└── Switch: 40×22px
    ├── OFF → bg-gray-300
    └── ON  → bg-emerald-500 + shadow-emerald-200
```

**URL Pill:**
```
bg-gray-50 border-gray-200 rounded-xl px-3 py-2
├── GlobeIcon (gray-400)
├── URL teks (gray-500, truncate max-w-[160px])
├── ExternalLink → hover orange-500
└── Copy → default gray-400, copied emerald-500 (CheckIcon)
```

**Profile Dropdown:**
```
Trigger:
  ├── Avatar: w-8 h-8 rounded-xl gradient orange-400→orange-600
  ├── Nama: text-xs font-semibold gray-800
  ├── Role: text-[10px] gray-400
  └── Chevron: rotate 0→180 saat buka

Dropdown (w-48 rounded-2xl):
  ├── Header: nama + email (border-b gray-100)
  ├── Edit Profil (gray-600 → gray-800 hover)
  └── Keluar (red-500, hover bg-red-50)
```

---

### 3. Toggle Switch

```tsx
// Container: 40px × 22px, rounded-full
// Thumb: 18px × 18px, bg-white, rounded-full
// OFF: bg-gray-300
// ON:  bg-emerald-500, shadow-md shadow-emerald-200
// Animasi thumb: translate-x-0 → translate-x-[18px], duration-300
```

---

### 4. Tooltip

Muncul saat sidebar collapsed, menggunakan `group-hover`.

```tsx
// Posisi: absolute left-full, -translate-y-1/2
// Style: bg-gray-800 text-white text-xs rounded-lg px-2.5 py-1.5
// Arrow: border trick → border-r-gray-800
// Fade: opacity-0 → group-hover:opacity-100, duration-200
```

---

### 5. Avatar

```tsx
// Size: w-8 h-8 (32px) — Topbar
// Size: w-10 h-10 (40px) — Logo badge Sidebar
// Shape: rounded-xl
// Style: bg-gradient-to-br from-orange-400 to-orange-600
// Teks: inisial 2 huruf, text-white text-xs font-bold
// Shadow: shadow-sm shadow-orange-200
```

---

## 🖱️ Interaction States

### Hierarki Hover

```
Default  → tidak ada background
Hover    → bg-gray-50 (ringan, hampir tidak terlihat)
Active   → bg-orange-50 + warna orange
Pressed  → bg satu level lebih gelap (orange-600/700)
```

### Icon Color States

```
Default  → gray-400
Hover    → gray-600 atau orange-500 (tergantung konteks)
Active   → orange-500
```

### Feedback Visual Aksi

```
Copy berhasil → icon ganti ke CheckIcon, warna emerald-500, reset 2 detik
Toggle ON     → label "Published", warna emerald, switch geser
Toggle OFF    → label "Draft", switch balik, warna abu
```

---

## 📦 Layout Shell

```
<body className="flex min-h-screen bg-gray-50">
  <Sidebar />                          ← fixed kiri
  <div className="flex flex-col flex-1 min-w-0">
    <Topbar />                         ← sticky atas
    <main className="flex-1 p-6">     ← konten halaman
      {children}
    </main>
  </div>
</body>
```

**Background halaman:** `bg-gray-50` — bukan putih murni, memberikan kontras lembut dengan komponen surface putih.

---

## 🗂️ Struktur File

```
components/
├── NavContext.tsx      ← shared state active nav (NavProvider, useNav)
├── Sidebar.tsx         ← sidebar dengan collapse
├── Topbar.tsx          ← topbar dengan breadcrumb & actions
└── ui/
    ├── Toggle.tsx      ← reusable switch component
    ├── Avatar.tsx      ← reusable avatar
    └── Tooltip.tsx     ← reusable tooltip
```

---

## ✅ Do's & Don'ts

### ✅ Do

- Gunakan `rounded-xl` sebagai radius default semua komponen
- Selalu tambahkan `transition-all duration-200` pada elemen interaktif
- Gunakan `orange-500` untuk satu aksi utama per area/halaman
- Teks heading gunakan `font-semibold`, body `font-medium`
- Surface (card, panel) → `bg-white` dengan `border border-gray-100`
- Pill/input passif → `bg-gray-50 border border-gray-200`

### ❌ Don't

- Jangan gunakan lebih dari satu primary CTA oranye per area
- Jangan gunakan shadow besar (`shadow-2xl`) pada elemen biasa
- Jangan gunakan `font-bold` untuk body teks
- Jangan gunakan warna selain emerald untuk status "success/published"
- Jangan gunakan border berwarna (selain gray-100/200) kecuali untuk state error
- Jangan mix radius — `rounded-full` hanya untuk toggle/badge, bukan card

---

## 🔮 Panduan Komponen Baru

Saat membuat komponen baru, ikuti checklist ini:

- [ ] Gunakan token warna yang sudah ada (jangan hardcode hex)
- [ ] Default border: `border border-gray-100` atau `border-gray-200`
- [ ] Semua interaktif element punya `transition-all duration-200`
- [ ] Hover state: `hover:bg-gray-50` (ringan) atau `hover:text-orange-500`
- [ ] CTA/aksi utama: `bg-orange-500` + `shadow-md shadow-orange-200`
- [ ] Destructive action: `text-red-500` + `hover:bg-red-50`
- [ ] Gunakan `cursor-pointer` secara eksplisit pada semua button
- [ ] Icon size: 20px nav, 15–17px topbar, 13–14px inline teks
- [ ] Tambahkan `focus:outline-none` pada button yang sudah punya visual state

---

*Dokumen ini dibuat berdasarkan implementasi Sidebar & Topbar OurBigDay v1.0*
*Update dokumen ini setiap kali ada keputusan desain baru yang disepakati.*
