# PRD — Photo Yuk

Photobooth web. Foto sendiri, foto rame dalam satu tempat, plus fitur LDR untuk dua orang yang berjauhan.

Status: draft v0.19  
Tanggal: 27 November 2026  
Produk: Photo Yuk

---

## 1. Ringkasan

Photo Yuk adalah photobooth di browser, tanpa install. Produk utamanya photobooth biasa: satu perangkat, beberapa jepretan, satu hasil yang bisa diunduh.

Ada tiga mode. Ukuran dan bentuk hasil mengikuti mode, bukan satu cetakan yang dipakai untuk semua.

| Mode | Siapa | Perangkat | Bentuk hasil |
| --- | --- | --- | --- |
| Sendiri | Satu orang | 1 | Strip vertikal sempit |
| Rame | Beberapa orang dalam satu tempat | 1 | Lembar lebar, foto lanskap |
| LDR | Dua orang yang berjauhan | 2 | Strip vertikal dua kolom |

Mode LDR adalah fitur tambahan. Dua ponsel masuk ke booth yang sama lewat satu link.

- **Live.** Keduanya online. Hitung mundur yang sama, shutter bersamaan.
- **Giliran.** Satu orang mengisi bagiannya sekarang, mengirim link. Yang satu lagi menyelesaikan nanti. Strip selesai kalau kedua bagian ada.

Sendiri dan Rame disusun di perangkat. LDR yang lewat server, karena dua ponsel harus menerima hasil yang sama.

## 2. Masalah

Orang butuh photobooth tanpa mesin fisik dan tanpa aplikasi: iseng sendiri, atau beberapa teman memotret bareng dari satu HP.

Pasangan LDR punya masalah tambahan. Mereka jarang punya foto “bareng” yang layak disimpan.

- Screenshot video call gelap, miring, dan penuh UI.
- Edit manual lambat dan hasilnya terlihat tempelan.
- Aplikasi couple harus di-install di kedua ponsel.
- Janji “nanti foto bareng” sering batal karena jam tidurnya beda.

Satu situs menutup keduanya. Photobooth biasa untuk yang sedang satu tempat. Mode LDR untuk yang tidak.

## 3. Untuk siapa

| Pengguna | Kebutuhan | Mode |
| --- | --- | --- |
| Pengguna solo | Photobooth klasik di HP | Sendiri |
| Rombongan teman / tamu acara | Beberapa orang muat dalam satu frame | Rame |
| Host acara kecil | QR di meja, satu HP memotret tamu | Sendiri atau Rame |
| Pasangan LDR | Foto bareng dari dua kota, lewat chat | LDR Live atau Giliran |
| Teman beda kota | Strip dua kolom tanpa install | LDR Live atau Giliran |

Bukan untuk studio foto, cetak massal, atau feed publik.

Pengguna pertama yang harus beres untuk produk utama: **satu HP menghasilkan strip sendiri dan lembar rame, lalu diunduh.**  
Pengguna pertama untuk fitur LDR: **dua ponsel, satu link, satu strip terunduh.**

## 4. Ide yang dipertimbangkan

**A. Photobooth biasa di web. (produk utama)**  
Satu kamera, empat jepretan, hasil diunduh. Mode Sendiri memakai strip sempit. Mode Rame memakai lembar lebar supaya beberapa orang tidak terpotong.

**B. LDR, live dan giliran. (fitur tambahan)**  
Tepat dua perangkat, satu strip dua kolom. Live kalau keduanya online. Giliran kalau zona waktunya beda.

**C. Adegan virtual (meja kafe, pantai, satu latar).**  
Keduanya ditempel ke background yang sama. Mudah terlihat palsu dan berat untuk v1. Bukan inti.

Yang tidak dikerjakan di v1: feed publik, akun wajib, filter wajah AR, video call di dalam booth, pesanan cetak, dan booth rame lewat banyak ponsel sekaligus.

## 5. Tujuan produk

1. Photobooth biasa dipakai dari browser: sendiri atau rame, tanpa akun.
2. Bentuk dan ukuran hasil mengikuti mode yang dipilih.
3. Fitur LDR menghasilkan satu strip dari dua ponsel, termasuk kalau keduanya tidak online bersamaan.
4. Foto privat secara bawaan. Tidak masuk galeri publik.

Berhasil untuk v1 kalau mode Sendiri dan Rame mengunduh hasil dengan ukuran yang benar, dan seorang host LDR bisa mengirim link sampai partner mengunduh strip yang sama.

## 6. Prinsip

- Ponsel dulu, Android dan iOS. Semua mode dan semua fitur tersedia di keduanya, termasuk pasangan beda sistem. Desktop boleh, tapi aliran utama di browser HP.
- Satu layar, satu keputusan. Tidak ada halaman cara pakai. Layar berikutnya sudah menjelaskan dirinya sendiri.
- Satu link cukup untuk LDR. Tidak ada daftar akun untuk mencoba.
- Setiap jepretan, termasuk ulang, didahului hitung mundur 10 detik. Tidak ada shutter instan.
- Hasil terlihat seperti hasil mesin photobooth: bingkai, jarak antar foto, cap tanggal.
- Lebar hasil datang dari mode, bukan dari pengguna yang menarik-narik crop.
- Tulisan pada hasil opsional. Kosong berarti tidak ada teks.
- Privasi bawaan. Link hasil hanya untuk yang memegang URL.
- Kalau jaringan jelek, sesi LDR tidak hilang. Bagian yang sudah diambil tersimpan.
- Biaya v1 nol rupiah. Tidak membeli domain.

## 7. Cakupan v1

### 7.1 Tiga mode, tiga ukuran

Pengguna memilih mode di beranda sebelum kamera dibuka. Pilihan itu mengunci bentuk hasil.

| | Sendiri | Rame | LDR |
| --- | --- | --- | --- |
| Orang dalam sesi | 1 | Beberapa, satu tempat | Tepat 2, beda tempat |
| Kamera | 1 | 1 | 2, satu per ponsel |
| Jepretan | 1–4 (pilih) | 1–4 (pilih) | 1–4 ronde (pilih) |
| Bentuk tiap foto | Potret 4:5 | Lanskap 3:2 | Dua persegi berdampingan |
| Susunan | N foto ditumpuk | 1 / berdampingan / 2×2 | N baris × 2 kolom |
| Rasio lembar | 1 : 3 | 4 : 3 | 3 : 4 |
| Piksel unduhan | 800 × 2400 | 2400 × 1800 | 1800 × 2400 |
| Diproses | Di perangkat | Di perangkat | Di server |

Sendiri terasa seperti strip mesin yang sempit: cocok untuk satu wajah.

Rame lebih lebar dan horizontal. Tiap foto lanskap, disusun 2×2, supaya tiga sampai enam orang muat tanpa wajah menjadi kecil. Di layar HP, pratinjau mengecil mengikuti lebar layar. File yang diunduh tetap 2400 × 1800.

LDR tetap strip vertikal, lebih lebar dari Sendiri karena tiap baris berisi dua foto. Bukan lembar horizontal seperti Rame.

Setiap kali kamera akan menjepret, angka hitung mundur (bawaan uji: **5** detik, diatur di `COUNTDOWN_SEC` pada `ui/index.html`) tampil di bilah atas, lalu shutter. Frame tetap kelihatan. Angka tidak ikut terbalik. Berlaku untuk Sendiri, Rame, Live, Giliran, dan saat pengguna mengulang. Tidak ada tombol yang langsung memotret.

Setelah tiap jepretan, foto itu tampil di lubangnya. Pengguna memilih **Ulang foto ini** atau **Lanjut**. Ulang membuang hanya jepretan itu dan mengembalikan kamera di lubang yang sama. Jepretan pengganti tetap menunggu hitung mundur 10 detik. Lanjut mengunci jepretan itu dan membuka lubang berikutnya. Pada jepretan terakhir (sesuai jumlah take yang dipilih: 1, 2, 3, atau 4), tombol utamanya **Lanjut edit**. Di Live, ulang satu jepretan mengulang ronde itu untuk kedua ponsel. Jumlah take dipilih di layar template, sebelum kamera.

Di layar kamera ada kendali **Cermin hidup** atau **Cermin mati**, di semua mode.

- Kamera depan mulai dengan cermin hidup, supaya mengangkat tangan kanan terasa seperti berkaca.
- Kamera belakang mulai dengan cermin mati.
- Berganti kamera mengembalikan cermin ke bawaan kamera itu. Pengguna bisa mengubahnya lagi sebelum jepretan.
- Foto di dalam lubang mengikuti cermin. Hiasan frame dan angka hitung mundur tidak dibalik. File yang disimpan memakai arah foto saat jepretan. Tidak ada hasil yang terbalik diam-diam.
- Di LDR, tiap ponsel mengatur cerminnya sendiri. Yang diunggah sudah dalam arah pilihan itu. Server tidak membalik foto lagi.

Template bingkai dipilih dari galeri di 7.7, lalu frame itu tampil di layar kamera. Lubang yang sedang diambil adalah jendela kamera. Lubang yang sudah diambil menampilkan fotonya. Lubang yang belum diambil kosong. Di LDR, ponsel yang sedang menjepret mengisi kolom kiri. Filter dan stiker tidak dipilih di sini. Keduanya ada di layar edit, setelah jepretan selesai, dari daftar di 7.9 dan 7.10. Ukuran kanvas tetap mengikuti mode.

### 7.2 Sendiri

1. Buka beranda, pilih **Foto sendiri**.
2. Izin kamera.
3. Pilih bingkai dari katalog. Tulisan hasil boleh diisi, boleh dikosongkan.
4. Empat jepretan potret di dalam frame yang dipilih. Tiap jepretan menunggu hitung mundur 10 detik, lalu pengguna mengunci jepretan itu atau mengulang hanya jepretan itu.
5. Layar edit: pilih filter dan tambah stiker, lalu unduh PNG 800 × 2400. Undo membatalkan perubahan edit terakhir.

### 7.3 Rame

1. Buka beranda, pilih **Foto rame**.
2. Izin kamera.
3. Pilih bingkai.
4. Layar menampilkan petunjuk satu baris: jarangkan HP, semua orang masuk ke frame lebar.
5. Empat jepretan lanskap 3:2 di dalam frame yang dipilih, hitung mundur 10 detik, lalu kunci atau ulang jepretan itu saja. Kamera depan adalah bawaan; bisa pindah ke kamera belakang (lebih nyaman kalau HP disandarkan).
6. Layar edit: pilih filter dan tambah stiker, lalu unduh PNG 2400 × 1800. Undo membatalkan perubahan edit terakhir.

Satu perangkat. Orang tambahan berdiri di depan kamera yang sama, bukan bergabung lewat link. Tidak ada unggahan ke server.

### 7.4 LDR Live (dua orang, bersamaan)

1. Host pilih **Foto LDR**, lalu **Live**. Isi nama tampilan dan kota (opsional).
2. Sistem membuat kode ruangan dan link.
3. Host salin link ke WhatsApp / chat.
4. Tamu buka link, isi nama, izinkan kamera.
5. Keduanya melihat status: siapa yang sudah siap. Pratinjau kamera lawan tidak ditampilkan. Yang tampil hanya nama, kota, dan lampu “siap”.
6. Host menekan mulai. Hitung mundur 10 detik tampil di kedua layar.
7. Empat ronde. Tiap ronde: hitung mundur, kedua kamera menjepret, kedua sisi mengunggah. Sesudahnya, host memilih ulang ronde itu atau lanjut.
8. Server menyusun strip 1800 × 2400. Keduanya melihat hasil yang sama.
9. Host membuka layar edit pada strip itu: filter dan stiker dipilih sekali, supaya kedua ponsel mengunduh piksel yang sama.
10. Unduh PNG atau salin link hasil.

Kalau satu sisi gagal mengunggah dalam 15 detik, ronde itu diulang, bukan strip yang bolong.

### 7.5 LDR Giliran (dua orang, tidak bersamaan)

1. Host pilih **Foto LDR**, lalu **Giliran**. Pilih bingkai, isi nama dan kota.
2. Host mengambil 4 foto bagiannya, lalu mengirim link.
3. Link membuka booth yang sudah terisi separuh. Partner melihat slot host (hasil jadi, bukan kamera live) dan mengambil 4 foto bagiannya.
4. Setelah partner selesai, partner membuka layar edit: filter dan stiker dipilih sekali pada strip 1800 × 2400. Strip itu lalu terkunci dan bisa diunduh kedua belah pihak lewat link yang sama.
5. Booth yang belum selesai berlaku 7 hari, lalu dihapus.

Yang membuka dan mengisi lebih dulu berada di kolom kiri.

### 7.6 Isi di bawah hasil

Semua mode mencantumkan tanggal sesi di tepi bingkai.

Tulisan tambahan opsional di semua mode dan semua bingkai yang punya slot teks. Pengguna boleh mengisi, boleh melewatinya. Isi bebas, tidak dibatasi bahasa, maks. 40 karakter. Kalau kosong, slotnya tidak meninggalkan lubang kosong yang aneh; tanggal tetap di tempatnya.

- Sendiri dan Rame: tanggal, plus tulisan itu bila diisi.
- LDR: tanggal, dua nama jika diisi, dua kota jika diisi dalam bentuk `Jakarta × Berlin`, plus tulisan bebas bila diisi.

### 7.7 Template bingkai

Galeri tetap dikelompokkan, dan tiap kartu menampilkan contoh. Yang terpilih berbingkai tanah liat. Jumlah foto tetap empat. Lebar kanvas tetap mengikuti mode.

Yang ikut di v1 tanpa berkas gambar hanya dua template:

| Template | Rupa | Warna |
| --- | --- | --- |
| Polos | Foto dan tanggal, tanpa hiasan | Latar bebas, dipilih pengguna |
| Garis | Sama dengan Polos, ditambah garis tipis | Latar bebas, garis tetap tinta |

Warna latar Polos dan Garis boleh warna apa saja. Pengguna memilih lewat pemilih warna, bukan dari daftar tetap. Bawaan `#FFF7EF`. Pemilih yang sama ada lagi di layar edit, setelah jepretan selesai. Undo mengembalikan warna sebelumnya.

Frame bergambar disiapkan oleh pembuat situs, lalu menjadi katalog yang pengunjung pilih. Pengunjung tidak mengunggah frame.

Sketsa bentuk sederhana tidak dipakai. Yang masuk galeri adalah desain yang digambar untuk produk ini. Tiap desain punya tiga PNG, satu per mode, supaya lubang foto tidak tergencet:

| Berkas | Kanvas | Susunan lubang |
| --- | --- | --- |
| `assets/frames/nama-sendiri.png` | 800 × 2400 | 4 foto potret, bertumpuk |
| `assets/frames/nama-rame.png` | 2400 × 1800 | 4 foto lanskap, grid 2×2 |
| `assets/frames/nama-ldr.png` | 1800 × 2400 | 4 baris, tiap baris 2 foto persegi |

Lubang foto transparan. Hiasan di atas foto. Stiker katalog ada di `assets/stickers/`, satu benda per berkas, 512 × 512, latar transparan.

Katalog yang sudah ada di `assets/frames/` (khusus **4 take**): Pastel pop, Lace maroon, Scrapbook, Zine merah, Boarding pass, Checker hijau, Grid biru, dan Film perak. Masing-masing tiga berkas.

Ditambah **template gaya baru** (CSS/SVG di UI, 1–4 take): Strip putih, Film Yuk, Film kertas, Scrap abu, Polaroid gelap, Komik titik, Zine pop, dan Laut biru.

Ditambah juga **frame PNG hasil generate** (khusus 4 take, di `assets/frames/`): Strip klasik, Film Yuk hitam, Film memory, Scrap netral, Polaroid navy, Komik Yuk, Zine lagu, Laut Yuk, Film 35 Yuk. Script: `assets/frames/_gen_ref_frames.py`.

**Template 1–4** dari folder `template-foto-1-4/` sudah disalin ke `assets/frames/` (36 PNG + `manifest-1-4.json`): Retro merah, Scrapbook biru, Komik merah, Scrapbook navy, Film sprocket, Film putih, Film gelap, Polaroid minimal, Kolase karakter — masing-masing varian 1/2/3/4 foto. UI memilih berkas sesuai jumlah take.

**Paket v7** dari `photobooth-v7/` (28 PNG + slot di UI + `manifest-v7.json`): Polaroid taupe, Film autumn, Film hitam putih, Film senja, Film grain, Film doodle, Oval biru — masing-masing 1–4 foto. Ditambah 22 stiker kucing/shark v7 di `assets/stickers/`.

Layar kamera memakai kamera perangkat lewat `getUserMedia` (perlu izin browser). Angka hitung mundur ada di bilah atas (bukan overlay tengah), supaya tidak menutup wajah saat pose.

Di layar edit, **tanggal** dan **tulisan** opsional lewat dua tombol terpisah (bawaan: keduanya sembunyi) — bisa tanggal saja, tulisan saja, atau keduanya. Filter warna punya **intensitas 0–100%**. Di kamera ada **look AR** sederhana (kucing, kacamata, mahkota, hati) yang mengikuti wajah lewat MediaPipe Face Landmarker; butuh jaringan untuk unduh model. Bukan setara penuh filter efek TikTok.

**Simpan foto**: frame **Gaya baru** digambar langsung ke kanvas; frame PNG/v14/polos lewat html2canvas. **Filter warna di-bake ke piksel** sebelum unduh (html2canvas tidak menangkap CSS filter). Stiker, tanggal/tulisan ikut jika dinyalakan. Tombol edit stiker tidak ikut. Mode LDR Giliran tetap ke layar kirim tautan dulu.

Stiker di `assets/stickers/`: hati, bintang, bunga, gelembung, percik, pita, perangko, dan lima kucing.

Menambah frame atau stiker berarti pembuat situs menambah berkas ke folder itu. Bukan dataset, dan bukan unggahan pengunjung. Prompt untuk membuat gambarnya ada di `assets/PROMPT-FRAME-DAN-STIKER.md`.

### 7.10 Stiker

Stiker juga disiapkan oleh pembuat situs, disimpan di `assets/stickers/`: beberapa PNG berlatar transparan, 512 × 512. Pengunjung memilih dari baki itu. Mereka tidak mengunggah stiker, dan stiker tidak mengikuti wajah.

Dua cara stiker muncul:

- **Otomatis.** Sebuah template boleh sudah menaruh beberapa stiker. Catatannya: nama berkas, posisi dalam persen, skala, dan rotasi. Saat hasil terbuka, stiker itu sudah ada di tempatnya.
- **Bebas.** Di layar edit, setelah jepretan selesai, pengunjung menambah stiker dari baki ke template mana pun, termasuk Polos dan Garis. Stiker digeser dengan jari. Saat dipilih, titik di tepi kanan stiker ditarik untuk memutar dan mengubah ukuran sekaligus. Ukuran bergerak antara 0,4 dan 2,4 kali. Tanda × di stiker menghapusnya. Tidak ada tombol terpisah untuk putar atau ukuran. Semua itu bisa diubah sampai disimpan. Tombol **Undo** membatalkan satu perubahan edit terakhir: filter, warna latar, stiker baru, geseran, putaran, ukuran, atau hapus.

Polos dan Garis tidak menaruh stiker otomatis. Template bergambar boleh menaruh nol atau beberapa.

Susunan akhir, termasuk posisi, ukuran, dan rotasi, dikunci saat pengguna menekan Simpan foto.

### 7.9 Filter warna

Dua belas filter (Asli, Lembut, Hangat, Dingin, Mono, Film, Retro, Klasik, Vintage, Fade, Noir, Pop), dipilih di layar edit setelah jepretan selesai, bukan di layar kamera. Berlaku untuk semua mode dan untuk semua foto dalam satu hasil. Filter mengubah warna foto saja. Hiasan frame dan stiker tetap warna aslinya. Pratinjau hasil dan file yang disimpan memakai filter yang sama (di-bake ke piksel). Bawaan: Asli.

| Filter | Yang terlihat |
| --- | --- |
| Asli | Warna kamera, tanpa ubahan |
| Lembut | Kontras lebih rendah, sedikit lebih terang |
| Hangat | Nuansa kuning lembut |
| Dingin | Nuansa biru lembut |
| Mono | Hitam putih |
| Film | Kontras sedikit naik, warna agak pudar |

Filter dihitung di browser saat gambar diambil. Tidak ada berkas filter yang diunggah, dan tidak ada model wajah.

### 7.8 Perangkat

Satu situs yang sama untuk semua perangkat. Tidak ada mode yang hanya ada di iPhone atau hanya di Android.

| Perangkat | Browser yang diuji |
| --- | --- |
| Ponsel dan tablet Android 10 ke atas | Chrome |
| iPhone dan iPad, iOS 16 ke atas | Safari |

Sendiri, Rame, Giliran, dan Live berjalan di setiap perangkat di tabel itu. Untuk LDR, tiga pasangan ini wajib jalan, dengan hasil PNG yang sama:

- Android dengan Android
- iPhone dengan iPhone
- iPhone dengan Android

Yang sama di semua perangkat: mode, bingkai, hitung mundur 10 detik, ukuran hasil, dan isi strip. Yang menyesuaikan sistem hanya cara menyimpan. Di Android, file PNG terunduh. Di iPhone, gambar dibuka lalu disimpan ke Foto lewat lembar berbagi.

Kamera hanya diminta setelah pengguna mengetuk tombol. Pratinjau tetap di dalam halaman.

Link yang dibuka dari dalam WhatsApp, Instagram, atau aplikasi chat lain sering memblokir kamera, di Android maupun iPhone. Kalau terdeteksi, layar hanya menampilkan satu langkah: buka link yang sama di browser utama perangkat (Chrome di Android, Safari di iPhone). Kamera tidak dipaksa hidup di browser dalam aplikasi itu.

## 8. Di luar v1

- Akun, login, riwayat cloud jangka panjang
- Cetak dan ongkir
- Video, GIF, atau boomerang
- Filter wajah AR, background virtual, AI “jadikan satu foto”. Filter warna di 7.9 tetap masuk v1.
- Galeri publik atau ranking
- Pembayaran
- Aplikasi native di App Store atau Play Store. Pemakaian lewat browser di Android dan iOS tetap masuk cakupan.
- Rame lewat banyak ponsel (lebih dari satu kamera dalam satu sesi grup)
- LDR untuk lebih dari dua orang
- Pengunjung mengunggah frame atau stiker sendiri. Katalog keduanya disiapkan pembuat situs.
- Moderasi konten otomatis tingkat lanjut (lihat risiko)

## 9. Alur utama

```text
Beranda
  ├─ Foto sendiri → izin kamera → pilih bingkai → 4 jepretan potret di dalam frame
  │                 → edit filter dan stiker → strip 800×2400 → unduh
  ├─ Foto rame → izin kamera → pilih bingkai → 4 jepretan lanskap di dalam frame
  │              → edit filter dan stiker → lembar 2400×1800 → unduh
  └─ Foto LDR
        ├─ Live → buat ruang → bagikan link → kedua sisi siap
        │         → 4 ronde serempak → edit sekali → strip 1800×2400 → unduh
        └─ Giliran → buat ruang → satu sisi jepret
                    → kirim link → sisi lain jepret → edit sekali → strip 1800×2400 → unduh
```

Halaman hasil memuat foto, tombol unduh, dan (khusus LDR) tombol salin link. Tidak ada tombol “publikasikan”.

## 10. Kebutuhan fungsional

ID bisa dipakai sebagai tiket saat membangun.

**Masuk dan kamera**

- F-01 Beranda menampilkan tiga pilihan: Sendiri, Rame, LDR. Satu layar, tanpa scroll panjang di ponsel, tanpa halaman cara pakai. Tiap pilihan punya satu baris keterangan (“satu orang”, “beberapa orang, satu HP”, “dua HP, beda tempat”). Pilihan LDR membuka langkah Live atau Giliran.
- F-01b Tiap layar setelah beranda punya satu tombol utama di bawah. Pengguna tidak perlu membaca panduan terpisah untuk menyelesaikan sesi.
- F-02 Situs meminta izin kamera hanya setelah pengguna memilih mode, bukan saat halaman pertama dibuka.
- F-03 Jika izin ditolak, tampilkan cara mengaktifkannya di Chrome Android dan Safari iPhone. Tidak ada mode unggah-file di v1, supaya hasilnya tetap terasa booth.
- F-03b Pratinjau kamera tetap di dalam halaman di Android dan iOS. Simpan hasil: unduh PNG di Android, lembar berbagi ke Foto di iPhone. Ukuran piksel hasil tetap mengikuti F-21 di kedua sistem.
- F-03c Jika halaman dibuka di browser dalam aplikasi (WhatsApp, Instagram, dan sejenisnya), tampilkan langkah buka di browser utama perangkat dan jangan minta kamera di sana. Berlaku di Android dan iPhone.
- F-03d Semua mode dan semua fitur bisa diselesaikan dari Android, dari iOS, dan dari pasangan LDR campuran. Tidak ada layar, bingkai, atau tombol yang disembunyikan menurut sistem perangkat.
- F-04 Kamera depan adalah bawaan. Pengguna bisa beralih ke kamera belakang.
- F-04b Di layar kamera ada kendali cermin untuk semua mode. Teksnya **Cermin hidup** atau **Cermin mati**, dan ketukan membalik keadaan.
- F-04c Bawaan cermin: hidup di kamera depan, mati di kamera belakang. Mengganti kamera mengembalikan bawaan itu.
- F-04d Arah kiri-kanan foto di lubang frame mengikuti keadaan cermin saat jepretan itu. Hiasan frame dan angka hitung mundur tidak dibalik. Di LDR, masing-masing ponsel mengirim foto yang sudah sesuai pilihannya.
- F-05 Memilih mode mengunci rasio viewfinder sebelum jepretan pertama: 4:5 untuk Sendiri, 3:2 untuk Rame, persegi untuk tiap sisi LDR.
- F-05b Setiap jepretan di semua mode diawali hitung mundur 10 detik, angka besar dari 10 sampai 1, di atas frame yang sedang dipakai. Frame tetap kelihatan. Termasuk jepretan ulang. Selama hitung mundur, shutter tidak bisa ditekan lagi.
- F-05c Layar kamera menampilkan frame yang dipilih. Lubang yang sedang diambil menampilkan kamera dan diberi garis tanah liat. Lubang selesai menampilkan fotonya. Lubang belum diambil kosong. Di LDR, ponsel ini mengisi kolom kiri.
- F-05d Setelah tiap jepretan, tombol utama menjadi **Lanjut** (atau **Lanjut edit** pada jepretan keempat) dan tombol teks **Ulang foto ini**. Lanjut mengunci hanya jepretan itu. Ulang membuang hanya jepretan itu.

**Ruangan (LDR saja)**

- F-06 Membuat ruang Live atau Giliran menghasilkan kode 6 karakter dan URL.
- F-07 Ruang LDR menampung tepat 2 peserta. Orang ketiga melihat “booth ini sudah penuh”. Mode Rame tidak membuat ruang.
- F-08 Host bisa menyalin link dan kode. Pesan salin menyertakan satu kalimat ajakan, supaya tinggal tempel di chat.
- F-09 Nama tampilan maks. 20 karakter. Kota maks. 24 karakter. Keduanya opsional dan hanya ada di LDR.
- F-10 Tulisan hasil opsional, maks. 40 karakter, bebas bahasanya, disunting sebelum hasil dikunci. Kosong adalah pilihan yang sah. Slot teks ada di setiap template.
- F-10b Galeri menampilkan Polos, Garis, dan setiap frame PNG yang disiapkan pembuat situs. Pengunjung hanya memilih, tidak mengunggah. Template bawaan saat layar dibuka: Polos.
- F-10c Layar edit, setelah empat jepretan selesai, menyediakan enam filter warna. Filter mengubah foto saja, bukan hiasan frame atau stiker. Asli adalah bawaan. File yang disimpan memakai filter yang terakhir dipilih.
- F-10d Pada Polos dan Garis, pengguna memilih warna latar apa saja, di layar template dan lagi di layar edit. Warna itu terlihat di contoh, di hasil, dan di file yang disimpan. Undo di layar edit mengembalikan warna sebelumnya.
- F-10e Baki stiker ada di layar edit, bersama filter. Isinya hanya desain yang disiapkan pembuat situs. Stiker otomatis dari template sudah tampil. Stiker digeser langsung. Titik di stiker yang dipilih mengatur putaran dan ukuran. Tanda × di stiker menghapusnya. Tidak ada baris tombol untuk itu. Undo membatalkan satu perubahan edit terakhir.

**Live**

- F-11 Kedua klien menampilkan hitung mundur yang sama. Selisih antar perangkat yang ditoleransi: 300 ms.
- F-12 Hanya host yang bisa mulai ronde dan mengulang ronde.
- F-13 Satu sesi Live = 4 ronde. Tidak bisa dikurangi di v1.
- F-14 Jepretan diambil di perangkat, dikompresi, lalu diunggah. Resolusi sisi panjang maksimal 1280 px.
- F-15 Jika unggahan satu sisi gagal, ronde diulang untuk keduanya.
- F-16 Setelah 4 ronde sukses, strip tersedia di kedua perangkat tanpa refresh manual.

**Giliran**

- F-17 Sisi yang sudah selesai tidak bisa mengambil ulang setelah partner membuka link. Sebelum partner membuka, pengisi pertama boleh ulang.
- F-18 Partner melihat foto sisi kiri per frame sebelum menjepret miliknya, supaya pose bisa dijawab.
- F-19 Strip Giliran terkunci saat sisi kedua selesai. Tidak ada edit ulang.
- F-20 Pengingat di halaman: “link ini berlaku 7 hari”.

**Hasil**

- F-21 Unduhan berupa satu PNG. Sendiri 800 × 2400. Rame 2400 × 1800. LDR 1800 × 2400. Tidak ada pilihan ukuran lain di v1.
- F-22 Pratinjau di HP menyesuaikan lebar layar. Piksel file unduhan tetap sesuai F-21.
- F-23 Link hasil LDR bersifat rahasia (token panjang di URL), bukan urutan angka yang mudah ditebak.
- F-24 Halaman hasil LDR tetap bisa dibuka sampai masa simpan habis. Sendiri dan Rame tidak punya halaman hasil di server; unduhan langsung dari perangkat.

**Sendiri dan Rame**

- F-25 Sendiri dan Rame tidak membuat ruang dan tidak mengunggah foto ke server. Penyusunan hasil terjadi di perangkat. Server hanya menyajikan halaman.

## 11. Kebutuhan non-fungsional

- N-01 HTTPS wajib. Browser menolak kamera di halaman tidak aman.
- N-02 Semua mode berjalan di Chrome pada Android 10 ke atas dan di Safari pada iOS 16 ke atas, termasuk pasangan LDR sesama sistem maupun campuran. Kamera, hitung mundur 10 detik, dan simpan hasil harus jalan di keduanya.
- N-03 Waktu sampai jepretan pertama, dari buka link sampai hitung mundur, di bawah 60 detik pada koneksi 4G biasa, kalau izin kamera sudah pernah diberikan.
- N-04 Foto LDR disimpan terenkripsi saat transit (HTTPS) dan dihapus otomatis 7 hari setelah dibuat.
- N-05 Tidak ada iklan di aliran pemotretan.
- N-06 Satu ruang Live menoleransi latensi unggah 15 detik per ronde sebelum dinyatakan gagal.
- N-07 Halaman tetap bisa dipakai dengan satu tangan: tombol utama di bagian bawah layar.
- N-08 Tidak ada halaman cara pakai, tooltip berlapis, atau pengaturan tersembunyi untuk menyelesaikan satu sesi.

## 12. Privasi dan keamanan

- Foto Sendiri dan Rame tidak meninggalkan perangkat.
- Foto LDR hanya bisa dibuka dengan URL hasil. Tidak diindeks, tidak masuk galeri umum.
- Tidak meminta email, nomor HP, atau akun untuk v1.
- Kode ruang 6 karakter cukup untuk bergabung selama ruang masih terbuka. Setelah strip selesai, kode ruang tidak lagi menampilkan kamera, hanya hasil jika pengguna memegang link hasil.
- Pengguna bisa menghapus booth LDR dari halaman hasil selama link masih dipegang. Penghapusan menghilangkan file di server dalam satu hari.
- v1 tidak memverifikasi usia dan tidak memindai wajah. Syarat pakai singkat menyatakan: jangan memotret orang lain tanpa izin, dan layanan ini bukan untuk konten eksplisit. Laporan penyalahgunaan via email di footer sudah cukup untuk v1.

## 13. Metrik

Diukur tanpa akun, memakai event anonim.

| Metrik | Target v1 | Arti |
| --- | --- | --- |
| Unduh / sesi Sendiri yang sampai pratinjau | ≥ 70% | Strip sempit terasa layak disimpan |
| Unduh / sesi Rame yang sampai pratinjau | ≥ 70% | Lembar lebar terasa layak disimpan |
| Selesai / ruang Live yang keduanya join | ≥ 60% | Sync-nya tidak bikin orang batal |
| Selesai / ruang Giliran yang sisi pertama sudah jepret | ≥ 40% | Partner benar-benar kembali |
| Unduh / strip LDR yang selesai | ≥ 70% | Hasil dua kolom dianggap layak disimpan |
| Waktu median host: buka situs → link LDR tersalin | ≤ 45 dtk | Tidak ribet |

Event minimum: `solo_start`, `solo_download`, `group_start`, `group_download`, `room_create`, `room_join`, `round_ok`, `round_retry`, `strip_ready`, `strip_download`.

Tidak merekam isi foto di analitik.

## 14. Arah teknis

Cukup untuk membangun, belum mengunci library.

- Sendiri dan Rame: halaman statis. Crop, hitung mundur, dan susun PNG terjadi di browser.
- LDR: satu layanan realtime kecil untuk ruang Live, plus object storage untuk Giliran dan file hasil. Masa hidup file 7 hari.
- Hitung mundur Live memakai jam server: klien meminta `startAt`, lalu menjalankan hitung mundur lokal.
- Kompresi terjadi di klien sebelum unggah. Crop mengikuti rasio mode (F-05).
- Penyusunan strip LDR di server, supaya kedua orang menerima piksel yang sama.
- Tidak ada akun. Token di URL adalah satu-satunya kunci.

### 14.1 Hosting

Biaya v1: **nol rupiah**. Tidak membeli domain. Alamat situs adalah subdomain gratis Cloudflare.

| Bagian | Layanan | Peran |
| --- | --- | --- |
| Situs | Cloudflare Pages | Halaman photobooth dan HTTPS |
| Alamat | `namaproduk.pages.dev` | Subdomain gratis, tanpa registrar |
| Ruang LDR | Cloudflare Workers | Kode ruang, hitung mundur, status siap |
| Foto LDR | Cloudflare R2 | File sementara, unduh gratis, hapus setelah 7 hari |

`namaproduk` mengikuti nama yang dipilih di bagian 18, misalnya `jepret.pages.dev`. Nama itu harus masih kosong saat proyek Pages dibuat. Sertifikat HTTPS ikut terbit. Tidak ada DNS berbayar dan tidak ada domain `.com` / `.my.id`.

Alasan pilihan ini:

- Sendiri dan Rame cukup di halaman statis. Pages melayaninya.
- LDR butuh proses kecil dan tempat file. Workers dan R2 ada di paket gratis yang sama.
- Semua akun yang dipakai (Cloudflare) bisa dibuat tanpa kartu kredit selama tetap di batas gratis.

Batas yang harus dijaga: Workers sekitar 100.000 permintaan per hari, R2 sekitar 10 GB tersimpan. Cukup untuk uji dan pemakaian awal selama foto LDR terhapus pada hari ke-7 dan ukuran unggahan mengikuti F-14.

Cadangan yang juga nol rupiah: Firebase Spark, alamat `namaproduk.web.app`, plus Firestore dan Storage. Kuota unduh Storage-nya 1 GB per hari, lebih sesak daripada R2, jadi Cloudflare tetap pilihan utama.

Vercel tidak dipakai. Paket gratisnya tidak menyertakan tempat penyimpanan foto.

## 15. Risiko

| Risiko | Dampak | Respons di v1 |
| --- | --- | --- |
| Link dibuka di dalam WhatsApp atau Instagram | Kamera tidak hidup di Android maupun iPhone | Layar buka di browser utama (F-03c), uji di kedua sistem |
| Frame Rame terasa sempit di pratinjau HP | Orang mengira hasilnya kecil | Petunjuk “hasil unduhan lebih lebar dari pratinjau”, piksel unduhan tetap F-21 |
| Jam perangkat meleset | Hitung mundur LDR tidak terasa bareng | Jangkar waktu dari server (F-11) |
| Satu sisi jaringan putus | Strip bolong | Ulang ronde (F-15) |
| Hasil LDR terlihat seperti dua foto ditempel | Orang tidak mengunduh | Bingkai strip yang rapat, crop wajah di tengah, label kota kecil |
| Link hasil bocor | Foto privat tersebar | Token panjang, masa 7 hari, tombol hapus |
| Konten tidak pantas diunggah | Risiko penyalahgunaan | Syarat singkat, penghapusan, tanpa galeri publik |

## 16. Rilis

**Rilis 1 — Photobooth biasa.**  
Mode Sendiri (800 × 2400) dan Rame (2400 × 1800), template Polos dan Garis dengan warna latar bebas, enam filter warna, stiker otomatis dan manual, tulisan opsional, hitung mundur 10 detik tiap jepretan, cermin hidup atau mati, unduh di perangkat. Frame bergambar menyusul begitu berkas PNG-nya ada.

**Rilis 2 — LDR Giliran.**  
Dua orang, tidak harus online bareng, strip 1800 × 2400. Ini yang paling sering bisa dipakai pasangan beda zona waktu.

**Rilis 3 — LDR Live.**  
Hitung mundur bersama dan unggah per ronde. Dirilis setelah Giliran sudah stabil.

**Rilis 4 — Hapus booth, dan masa simpan 7 hari yang terlihat di UI.**

## 17. Kriteria selesai v1

- Mode Sendiri mengunduh PNG 800 × 2400.
- Mode Rame mengunduh PNG 2400 × 1800, dengan empat foto lanskap di grid 2×2.
- Sendiri dan Rame tetap bisa mengunduh dalam mode pesawat setelah halaman termuat.
- Mode Sendiri dan Rame selesai di Chrome Android dan di Safari iPhone: izin kamera, hitung mundur 10 detik, hasil tersimpan, ukuran PNG sesuai mode.
- Giliran dan Live selesai untuk tiga pasangan, lewat browser utama bukan browser di dalam chat: Android–Android, iPhone–iPhone, dan iPhone–Android. Keduanya menerima PNG 1800 × 2400 yang sama.
- Live 4 ronde pada ketiga pasangan itu tanpa ulang yang disebabkan bug (ulang karena jaringan boleh, asal F-15 jalan).
- File LDR tidak lagi bisa diunduh pada hari ke-8.
- Tidak ada langkah login di semua mode.
- Tiap jepretan di ketiga mode menampilkan hitung mundur 10 detik sebelum shutter, termasuk saat ulang.
- Setelah tiap jepretan, pengguna bisa mengulang hanya jepretan itu atau lanjut. Di layar edit, Undo membatalkan perubahan terakhir, bukan seluruh sesi foto.
- Pengguna bisa menyelesaikan sesi tanpa membuka halaman panduan.
- Polos dan Garis memakai warna latar yang dipilih pengguna, dan warna itu ada di file yang disimpan.
- Stiker otomatis dari template sudah berada di hasil. Pengunjung menambah stiker dari katalog, lalu menggeser, mengubah ukuran, memutar, dan menghapusnya sebelum menyimpan. Tidak ada unggahan frame atau stiker dari pengunjung.
- Setelah empat jepretan, layar edit menampilkan filter dan stiker. Enam filter bisa dipilih, pratinjau foto berubah saat filter diketuk, hiasan frame tidak berubah, dan file tersimpan memakai filter yang sama.
- Di layar kamera, frame yang dipilih sudah tampil. Jepretan mengisi lubang berikutnya.
- Di kamera depan, cermin mulai hidup dan pratinjau terbalik kiri-kanan. Mematikannya mengembalikan arah sensor. File yang disimpan mengikuti keadaan saat jepretan.
- Pindah ke kamera belakang mematikan cermin. Menyalakannya lagi membalik pratinjau dan hasil.

## 18. Keputusan dari pertanyaan terbuka

1. **Nama.** Dikunci: **Photo Yuk**. Alamat gratis yang dituju: `photoyuk.pages.dev` (cek ketersediaan saat deploy di Cloudflare Pages).

2. **Tulisan.** Opsional. Boleh diisi, boleh tidak. Isi bebas, maks. 40 karakter. UI dalam Bahasa Indonesia.
3. **Kolom kiri LDR.** Yang mengisi lebih dulu. Tiap jepretan di semua mode menunggu 10 detik.
4. **Perangkat.** Android dan iOS, sendiri-sendiri maupun bersamaan. Semua mode dan semua fitur. Bukan aplikasi App Store atau Play Store.
5. **Cara pakai.** Tidak ada halaman terpisah. UI satu keputusan per layar, tombol utama di bawah, hitung mundur yang besar.
6. **Domain.** Tidak membeli domain. Situs hidup di `photoyuk.pages.dev` (atau nama dekatnya kalau sudah terpakai). Biaya proyek ini nol rupiah.
7. **Tampilan.** Arah Y2K / neubrutalisme ilustratif. Palette Color Hunt: `#1B365D`, `#005A9C`, `#60C1E5`, `#A0E0EF`. Ikon Font Awesome 6 via CDN. Detail di `UI-UX.md`.

---

Keputusan yang sudah dikunci di draft ini: nama Photo Yuk, web, tanpa akun, privat, tanpa biaya, bisa dipakai di Android dan iOS untuk semua mode termasuk pasangan campuran, photobooth biasa sebagai produk utama (Sendiri dan Rame, satu perangkat), LDR sebagai fitur tambahan untuk tepat dua perangkat, ukuran hasil mengikuti mode, template Polos dan Garis berwarna bebas, frame bergambar dari desain pembuat situs, stiker katalog yang bisa digeser, diubah ukurannya, dan diputar, enam filter warna, tulisan opsional, hitung mundur 10 detik tiap jepretan, cermin bisa hidup atau mati, tanpa halaman cara pakai, Giliran sebelum Live, foto LDR hilang setelah 7 hari, hosting Cloudflare paket gratis di subdomain `pages.dev`, tampilan Y2K / neubrutalisme ilustratif dengan Font Awesome.
