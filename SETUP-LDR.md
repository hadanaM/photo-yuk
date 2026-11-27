# Setup LDR (Vercel + Supabase gratis)

Agar **2 HP** bisa join 1 tautan, isi Supabase lalu deploy ke Vercel.

## 1. Buat project Supabase (gratis)

1. Buka [https://supabase.com](https://supabase.com) → New project.
2. Menu **SQL** → New query → tempel isi `supabase/schema.sql` → Run.
3. **Database → Publications** → centang tabel `ldr_rooms` untuk Realtime (atau jalankan perintah di komentar schema).
4. **Project Settings → API** salin:
   - Project URL
   - `anon` `public` key

## 2. Isi config di project

Edit `ui/config.js`:

```js
window.PHOTOYUK_CONFIG = {
  supabaseUrl: "https://XXXX.supabase.co",
  supabaseAnonKey: "eyJhbGciOi..."
};
```

Tes lokal: buka lewat server lokal (bukan `file://`), contoh:

```bash
npx --yes serve .
```

Lalu buka `http://localhost:3000/ui/`  

## 3. Deploy Vercel (gratis)

1. Push folder project ke GitHub (atau pakai Vercel CLI).
2. Import di [vercel.com](https://vercel.com) — root = folder project ini.
3. Deploy. URL contoh: `https://photoyuk.vercel.app`
4. Buka `/` atau `/ui/` — pastikan `config.js` ikut ter-deploy.

Nama subdomain: pilih saat create project (mis. `photoyuk`).

## 4. Cara tes 2 perangkat

### Giliran (paling gampang)
1. **HP A (host):** LDR → Giliran → pilih frame → foto sampai selesai → lanjut → dapat kode + tautan.
2. Salin tautan ke WhatsApp.
3. **HP B (partner):** buka tautan → isi nama → foto bagiannya → Simpan / unduh strip lengkap.
4. HP A bisa buka tautan yang sama lagi untuk melihat hasil selesai.

### Live
1. Host: LDR → Live → frame → layar ruangan → Salin tautan.
2. Partner buka tautan & join (nama terdeteksi di host).
3. Host tekan **Mulai foto**, keduanya isi kolom masing-masing.

## Catatan

- Tanpa `config.js` terisi, mode Sendiri/Rame tetap jalan; LDR akan minta setup.
- Foto disimpan sebagai JSON di tabel (cukup untuk tes). Kalau nanti penuh, pindah ke Supabase Storage.
- Domain custom (`.com`) biasanya berbayar; subdomain `.vercel.app` gratis.
