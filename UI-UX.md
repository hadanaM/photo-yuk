# UI/UX — Photo Yuk

Pratinjau yang bisa diklik: `ui/index.html`  
Mengikuti PRD v0.19. Merek di layar: **Photo Yuk**.

## 1. Arah tampilan

Arah **Y2K / neubrutalisme ilustratif** dengan palette Color Hunt `#1B365D #005A9C #60C1E5 #A0E0EF`.

- Satu layar memutuskan satu hal.
- Tiap tombol memakai kata kerja yang bisa langsung dikerjakan: Ambil foto, Pakai template ini, Salin tautan, Simpan foto, Undo, Kembali.
- Latar checkerboard mist × sky. Kartu dan tombol berbingkai navy tebal, bayangan keras offset (tanpa blur).
- Ikon lewat Font Awesome 6 CDN (`cdnjs`). Badge stiker di sudut layar memakai ikon FA, **hanya di beranda** supaya tidak menutup judul.
- Judul bagian (mis. “Berapa take?”) punya chip putih berborder supaya tetap terbaca.
- **Mobile dulu** (kolom ~430px). Dari **900px** ke atas: shell desktop lebih lebar (~1040px), beranda 3 kolom, galeri template 4 kolom, booth/edit dua kolom (pratinjau | kontrol).
- Komponen yang dipakai di seluruh situs hanya yang ada di bagian 3. Tidak ditambah.

## 2. Warna

Sumber: [Color Hunt](https://colorhunt.co/palette/1b365d005a9c60c1e5a0e0ef).

| Token | Hex | Pemakaian |
| --- | --- | --- |
| Navy | `#1B365D` | Tinta, tombol ditekan, aksen gelap |
| Blue | `#005A9C` | Tombol utama, teks tenang, kartu LDR |
| Sky | `#60C1E5` | Garis, kartu Rame, doodle |
| Mist | `#A0E0EF` | Latar kertas, kartu Sendiri |
| Kartu | `#EAF8FB` | Permukaan di atas mist |

Teks di tombol utama `#EAF8FB`. Kartu LDR memakai teks terang. Tiga kartu mode: mist, sky, blue.

Tidak dipakai: cream, terracotta, biru lama, ungu, dark mode penuh, bayangan bertingkat.

Kontras judul, penjelasan, dan tombol utama harus tetap terbaca di luar ruangan.

## 3. Komponen

Hanya ini.

| Komponen | Bentuk | Perilaku |
| --- | --- | --- |
| Merek | `photo yuk` besar, stroke navy, bayangan keras | Sinyal merek, bukan label kecil |
| Badge stiker | Lingkaran border navy + ikon Font Awesome | Dekorasi sudut, tidak bisa diketuk |
| Judul layar | Satu kalimat, kadang di kotak berbayangan | Mengatakan keputusan di layar itu |
| Kartu pilihan | Border 3px navy + shadow keras + ikon FA | Seluruh kartu bisa diketuk |
| Tombol utama | Pill, border navy, shadow keras, biru `#005A9C` | Satu per layar, menempel di bawah |
| Tombol teks | Teks tebal navy, sering dengan ikon FA | Kembali, Undo, atau langkah sekunder |
| Bidang teks | Satu baris, sudut 12px | Opsional. Placeholder menjelaskan bahwa boleh dikosongkan |
| Keping bingkai | Contoh kecil, dikelompokkan | Yang terpilih berbingkai biru 2px |
| Filter | Kapsul sudut 10px, bukan pill penuh bulat | Yang aktif biru |
| Jendela kamera | Frame yang dipilih | Lubang aktif menampilkan kamera |
| Angka | Besar, Syne, di atas frame | 10 sampai 1, frame tetap kelihatan |
| Hasil | Pratinjau bentuk strip sesuai mode | Edit filter dan stiker, lalu Simpan foto atau Undo |

Tidak ada: bilah menu, ilustrasi wajah orang, lencana status, toast bertumpuk, atau halaman cara pakai. Ilustrasi chrome boleh: benda booth (kamera, flash, strip, awan, bintang) dalam gaya datar. Stiker katalog hanya di atas hasil foto.

Huruf merek, judul, dan angka hitung mundur: **Fredoka**. Isi UI: **Nunito**. Ikon: **Font Awesome 6** lewat CDN.

## 4. Layar

Urutan ini yang dipakai. Tiap langkah adalah satu layar.

```text
Beranda
  ├─ Sendiri → Bingkai (pilih take 1–4 + template) → Kamera → Hitung mundur ×N → Edit → Simpan
  ├─ Rame    → Bingkai (pilih take 1–4 + template) → Kamera → Hitung mundur ×N → Edit → Simpan
  └─ LDR → Live atau Giliran → Bingkai (pilih take 1–4 + template)
        ├─ Live    → Tautan dan ruang tunggu → Kamera → Hitung mundur ×N → Edit → Simpan
        └─ Giliran → Kamera → Hitung mundur ×N → Edit → Kirim tautan
```

### Beranda

Merek: **photo yuk** (besar). Di bawahnya pertanyaan: **Mau foto yang mana?**

Tiga kartu memenuhi sisa layar.

| Kartu | Warna | Baris kedua |
| --- | --- | --- |
| Sendiri | Mist `#A0E0EF` | Satu orang |
| Rame | Sky `#60C1E5` | Beberapa orang, satu HP |
| LDR | Blue `#005A9C` | Dua HP, beda tempat |

Mengetuk kartu langsung pindah. Tidak ada tombol Lanjut tambahan.

### Live atau Giliran

Judul: **Kapan fotonya?**

| Kartu | Baris kedua |
| --- | --- |
| Live | Keduanya online, jepret bersamaan |
| Giliran | Satu orang dulu, yang lain menyusul |

Kartu ini memakai kertas, bukan tiga warna beranda. Garis tipis saja.

### Template

Judul: **Pilih template**

Di atas galeri: **Berapa take?** empat kapsul 1 / 2 / 3 / 4. Bawaan: 4. Label kamera jadi “1 dari N”. Frame PNG koleksi lama hanya aktif saat take = 4.

Dua kartu siap pakai: **Polos** dan **Garis**. Bawaan: Polos. Kalau salah satunya terpilih, pemilih warna muncul.

Seri **Gaya baru**: Strip putih, Film Yuk, Film kertas, Scrap abu, Polaroid gelap, Komik titik, Zine pop, Laut biru — CSS/SVG, ikut jumlah take, tanpa merek/tokoh berlisensi (ikon Font Awesome generik).

Seri **Koleksi PNG**: frame berkas di `assets/frames/`. Tidak ada tombol unggah.

Di bawah galeri, satu bidang tulisan opsional. Tombol utama: **Pakai template ini**.

### Tautan (LDR Live, sebelum kamera)

Judul: **Ajak satu orang**

Nama dan kota dua bidang opsional. Kode ruang besar, mudah dibaca.

Tombol utama mula-mula **Salin tautan**. Setelah tautan tersalin dan teman siap, tombol utama berganti **Mulai foto**. Sebelum teman siap, Mulai foto tidak ditampilkan.

Satu baris status: **Menunggu satu orang** lalu **Teman sudah siap**.

### Kamera

Lubang aktif menampilkan **kamera hidup** (`getUserMedia`, izin browser). Tombol **Kamera** dan **Cermin** lebarnya tetap (grid 2 kolom, label dua baris) supaya tidak berubah bentuk saat teks berganti. Frame yang dipilih tetap tampil di sekitar lubang.

Hitung mundur **tidak menutup pose**: angka dan teks “Tetap di tempat” di bilah atas bersama label “N dari M”, di luar jendela kamera.

Di bawah kamera: baris **look AR** (Tanpa AR / Kucing / Kacamata / Mahkota / Hati). Karakter mengikuti wajah saat live dan ikut tersimpan di jepretan.

### Edit (tambahan)

- Tombol **Tampilkan tanggal** / **Sembunyikan tanggal** — tanggal+tulisan di hasil opsional, bawaan sembunyi.
- Di bawah filter: slider **Intensitas** (0–100%) untuk filter selain Asli.

| Mode | Yang terlihat |
| --- | --- |
| Sendiri | Strip sempit, empat lubang bertumpuk |
| Rame | Lembar lebar, empat lubang 2×2 |
| LDR | Strip dua kolom. Ponsel ini mengisi kolom kiri |

Lubang yang sedang diambil menampilkan kamera dan diberi garis biru. Lubang yang sudah diambil menampilkan fotonya. Lubang yang belum diambil kosong. Hiasan frame tidak ikut cermin. Hanya foto di lubang yang membalik.

Di atas frame: **1 dari 4**, naik tiap jepretan.

Mode Rame menambah satu baris: **Jarakkan HP, masukkan semua orang.**

Tombol utama: **Ambil foto**. Mengetuknya tidak langsung memotret. Angka hitung mundur muncul di atas frame yang sama.

Di bawah frame, dua tombol teks sejajar:

| Tombol | Isi |
| --- | --- |
| Kamera | **Kamera depan** atau **Kamera belakang** |
| Cermin | **Cermin hidup** atau **Cermin mati** |

Cermin hidup membalik foto di lubang kiri-kanan. Angka hitung mundur dan hiasan frame tetap tidak terbalik. Foto yang disimpan memakai arah lubang, bukan arah angka. Bawaan: hidup untuk kamera depan, mati untuk kamera belakang. Ganti kamera mengembalikan bawaan itu.

### Hitung mundur

Tetap di layar kamera. Frame tidak diganti layar kosong. Angka 10 sampai 1 di atas frame, warna biru. Di bawah angka: **Tetap di tempat**.

Tombol di layar ini disembunyikan. Angka berganti tiap detik, membesar sebentar lalu tenang. Pada 1, foto masuk ke lubangnya dan diberi garis biru.

Tombol utama berganti **Lanjut**. Pada jepretan keempat, teksnya **Lanjut edit**. Tombol teks: **Ulang foto ini**. Kamera dan cermin disembunyikan sampai pengguna memilih ulang. Ulang mengembalikan **Ambil foto** di lubang yang sama, lalu hitung mundur 10 detik lagi. Lanjut membuka lubang berikutnya. Lanjut edit membuka layar edit.

### Edit

Judul: **Edit foto**

Pratinjau bentuk hasil, bukan crop yang bisa ditarik. Filter hanya mengubah warna foto. Hiasan frame tetap.

| Mode | Yang terlihat |
| --- | --- |
| Sendiri | Strip sempit, empat foto bertumpuk |
| Rame | Lembar lebar, empat foto lanskap 2×2 |
| LDR | Strip dua kolom, empat baris |

Di bawah hasil, untuk Polos dan Garis, pemilih **Warna latar** muncul lagi. Warna boleh apa saja dan langsung mengubah latar hasil.

Di bawahnya, satu baris filter yang bisa digeser: **Asli**, **Lembut**, **Hangat**, **Dingin**, **Mono**, **Film**. Yang aktif memakai warna biru. Foto di lubang berubah saat filter diketuk. Bawaan: Asli.

Di bawah filter ada baki stiker dari katalog situs. Stiker otomatis dari template sudah menempel. Mengetuk stiker di baki menambah satu. Stiker di hasil digeser dengan jari. Saat sebuah stiker terpilih, titik biru di tepi kanannya ditarik untuk memutar dan mengubah ukuran. Tanda × di pojok stiker menghapusnya. Tidak ada tombol perbesar, perkecil, atau putar di luar stiker.

Tombol utama: **Simpan foto**. Di Android itu mengunduh PNG. Di iPhone itu membuka lembar berbagi. Menyimpan mengunci posisi, ukuran, dan putaran stiker.

Tombol teks: **Undo**. Membatalkan satu perubahan terakhir di layar ini: filter, warna latar, stiker yang baru ditambah, geseran, putaran, ukuran, atau hapus. Ini bukan ulang sesi foto. Ulang satu jepretan tetap **Ulang foto ini**, sebelum masuk layar edit.

LDR Giliran, setelah host selesai, tombol utama di layar berikutnya: **Salin tautan**. Satu kalimat: **Temanmu mengisi bagian yang kosong.**

### Layar keadaan

Tetap satu keputusan, tetap komponen yang sama.

| Keadaan | Judul | Tombol utama |
| --- | --- | --- |
| Izin kamera ditolak | Kamera belum bisa dipakai | Buka pengaturan |
| Link terbuka di dalam WhatsApp atau Instagram | Buka di browser HP | Salin tautan |
| Booth LDR penuh | Booth ini sudah penuh | Kembali |
| Jaringan putus di tengah ronde | Jepretan ini belum terkirim | Ulangi jepretan |

Layar browser-dalam-aplikasi tidak mencoba menyalakan kamera.

## 5. Gerakan

Singkat, dan selalu menjawab ketukan.

| Kejadian | Gerakan | Durasi |
| --- | --- | --- |
| Kartu atau tombol ditekan | Mengecil ke 0.98 | 120ms |
| Pindah layar | Muncul dari transparan | 180ms |
| Bingkai dipilih | Garis berubah ke biru | 120ms |
| Angka hitung mundur | Membesar lalu kembali | 200ms |
| Tautan tersalin | Status berganti kalimat | tanpa popup |

Tidak ada animasi yang berjalan sendiri di beranda. Tidak ada confetti saat foto selesai.

Kalau perangkat meminta gerakan dikurangi, angka hitung mundur berganti tanpa membesar.

## 6. Ukuran ketukan

- Kartu dan tombol utama setinggi minimal 56px, lebih besar di beranda karena kartu mengisi layar.
- Jarak antar kartu 12px.
- Tepi layar 22px.
- Lebar kolom maksimal 430px di layar besar, supaya di laptop tetap terasa seperti booth di HP. Latar di luar kolom adalah kertas yang sedikit lebih gelap, `#E9E2D9`.

## 7. Yang tidak masuk tampilan

- Bayangan jatuh, blur kaca, ikon garis, ilustrasi orang di luar template
- Hiasan halaman selain galeri template. Yang ramai adalah contoh templatnya, bukan chrome di sekelilingnya.
- Lebih dari satu tombol utama di layar yang sama
- Pengaturan dalam menu
- Pilihan ukuran hasil. Ukuran sudah dikunci mode
- Nama mode dalam bahasa teknis (solo, room, session)
