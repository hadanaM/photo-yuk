# Photo Yuk

**Photobooth di browser.** Tanpa install, tanpa akun — jepret, pilih frame, unduh stripnya.

Buka di HP, di meja acara, atau bareng pasangan yang beda kota.

<p align="center">
  <img src="assets/frames/strip-klasik-sendiri.png" alt="Strip klasik" width="120" />
  &nbsp;
  <img src="assets/frames/polaroid-navy-sendiri.png" alt="Polaroid navy" width="120" />
  &nbsp;
  <img src="assets/frames/film-yuk-hitam-sendiri.png" alt="Film Yuk" width="120" />
  &nbsp;
  <img src="assets/frames/komik-yuk-sendiri.png" alt="Komik Yuk" width="120" />
  &nbsp;
  <img src="assets/frames/pastel-pop-sendiri.png" alt="Pastel pop" width="120" />
</p>

---

## Tiga mode, satu hasil yang beda

| Mode | Buat siapa | Perangkat | Bentuk hasil |
| --- | --- | --- | --- |
| **Sendiri** | Solo vibes | 1 HP | Strip vertikal sempit |
| **Rame** | Teman / tamu acara | 1 HP | Lembar lebar, lanskap |
| **LDR** | Dua orang beda kota | 2 HP | Strip dua kolom |

**LDR** punya dua cara main:
- **Live** — hitung mundur sama, shutter bareng
- **Giliran** — satu orang isi dulu, kirim link; partner selesaikan nanti

---

## Kenapa Photo Yuk

- Langsung dari browser — tidak perlu aplikasi
- Frame & stiker siap pakai (film, polaroid, komik, scrapbook, …)
- Filter + edit sebelum unduh
- Foto privat by default — tidak masuk galeri publik
- Mode Sendiri & Rame jalan offline di perangkat; LDR sync lewat Supabase

---

## Coba lokal

```bash
npx --yes serve .
```

Lalu buka [http://localhost:3000/ui/](http://localhost:3000/ui/)

> Mode Sendiri & Rame langsung bisa. Mode LDR butuh config Supabase (lihat di bawah).

---

## Setup LDR (opsional)

Agar dua HP bisa join satu tautan:

1. Buat project [Supabase](https://supabase.com) (gratis)
2. Jalankan SQL di `supabase/schema.sql`
3. Salin `ui/config.example.js` → `ui/config.js`, isi URL + anon key
4. Deploy ke [Vercel](https://vercel.com) (root = folder ini)

Detail langkah demi langkah: **[SETUP-LDR.md](SETUP-LDR.md)**

`ui/config.js` sengaja di-ignore git — jangan commit secret.

---

## Struktur singkat

```
├── ui/                 # App photobooth
│   ├── index.html
│   ├── ldr.js
│   └── config.example.js
├── assets/
│   ├── frames/         # Template strip
│   └── stickers/
├── supabase/           # Schema Realtime untuk LDR
└── vercel.json
```

---

## Docs

| File | Isi |
| --- | --- |
| [PRD.md](PRD.md) | Spesifikasi produk |
| [UI-UX.md](UI-UX.md) | Arah visual & komponen |
| [SETUP-LDR.md](SETUP-LDR.md) | Deploy Vercel + Supabase |

---

<p align="center">
  <sub>photo yuk — jepret dulu, cerita belakangan</sub>
</p>
