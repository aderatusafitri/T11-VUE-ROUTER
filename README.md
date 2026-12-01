# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama : Ade Ratu Safitri
- NIM  : F1D02410033
- Tema data : Resep

## Cara Menjalankan
```bash
npm install
npm run dev     # buka http://localhost:5173
npm run build   # membuat versi produksi di folder dist
```

## Halaman dan Rute
| Rute | Halaman | Isi |
|------|---------|-----|
| `/` | Beranda | Sambutan singkat dan tautan ke daftar resep |
| `/resep` | Daftar | 8 resep ditampilkan dengan `v-for` dan `:key` dalam bentuk kartu, tiap kartu punya tautan ke detail |
| `/resep/:id` | Detail | Semua field satu resep; bila `id` tidak ada, tampil pesan "tidak ditemukan" dan tautan kembali |
| `/tentang` | Tentang | Nama, NIM, dan jumlah resep (dihitung dari array, bukan ditulis manual) |
| `/:pathMatch(.*)*` | 404 | Halaman untuk alamat yang tidak dikenal |

## Pengujian

**1. Pindah halaman lewat menu.** Konten berganti tanpa muat ulang halaman, dan tautan yang aktif berubah warna menjadi hijau.

![Beranda](screenshot/01-beranda.png)
Halaman Beranda dengan menu "Beranda" aktif.

![Daftar resep](screenshot/02-daftar.png)
Halaman Daftar menampilkan 8 kartu resep dari array data.

![Tentang](screenshot/04-tentang.png)
Halaman Tentang menampilkan nama, NIM, dan jumlah resep (8) yang dihitung dari array.

**2. Buka detail dari daftar, lalu buka `/resep/999`.** Detail sesuai kartu yang diklik, sedangkan `id` yang tidak ada menampilkan pesan dan tautan kembali.

![Detail](screenshot/03-detail.png)
Detail resep yang dibuka dari kartu di halaman Daftar.

![Detail tidak ditemukan](screenshot/05-detail-tidak-ada.png)
Alamat `/resep/999` menampilkan pesan "Resep tidak ditemukan" dengan tautan kembali.

**3. Buka `/asal-asalan`.** Halaman 404 tampil.

![404](screenshot/06-404.png)
Alamat yang tidak dikenal menampilkan halaman 404.

**4. Build.** `npm run build` berhasil tanpa error.

![Build](screenshot/07-build.png)
Hasil `npm run build` yang berhasil.

## Deklarasi Penggunaan AI

## Deklarasi Penggunaan AI

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| `src/data/resep.js` | Claude | Membuat 8 data resep contoh | Mengecek nama, daerah asal, dan bahan utama satu per satu |
| `src/router/`, `App.vue`, `src/views/*` | Claude | Membantu memperbaiki dan mengecek eror kode dan menjelaskan cara kerjanya langkah demi langkah | Mengetik dan menjalankan sendiri, menguji 3 skenario di browser, dan `npm run build` |
| `README.md` | Claude | Membuat kerangka README | Menyesuaikan isi dengan hasil proyek saya |

Contoh prompt yang saya pakai:
- "Tolong jelaskan langkahnya step by step, bagaimana alur kerja tiap step"

Saya juga bertanya ke Claude saat ada kendala memilih fitur di `npm create vue@latest`.

## Kesimpulan & Kendala

**1. Apa bedanya `RouterLink` dengan `<a href>` biasa?**
`<a href>` membuat browser meminta dan memuat ulang seluruh halaman dari awal. `RouterLink` tidak memuat ulang halaman: Vue Router hanya mengganti isi `<RouterView />` sesuai rute yang dituju, sehingga perpindahan lebih cepat dan keadaan aplikasi tetap terjaga. `RouterLink` juga otomatis memberi class aktif (`router-link-exact-active`) pada tautan yang sedang dibuka, sehingga mudah diberi gaya berbeda.

**2. Mengapa `route.params.id` perlu diubah menjadi angka sebelum dibandingkan dengan `id` di data?**
Nilai parameter yang diambil dari alamat selalu bertipe teks (misalnya `"3"`), sedangkan `id` di data bertipe angka (`3`). Operator `===` membandingkan nilai sekaligus tipenya, sehingga `"3" === 3` bernilai `false` dan resep tidak akan ditemukan. Karena itu `id` diubah dulu dengan `Number(route.params.id)`.

**Kendala dan solusi:**
- Saat menjalankan `npm create vue@latest .`, Router sempat tidak terpilih (pilihan fitur tertulis `none`) karena saya menekan Enter sebelum menekan Space pada pilihan Router. Solusinya, proses saya batalkan dengan Ctrl + C, lalu saya ulang dan memilih Router dengan tombol panah dan Space sebelum Enter.
- Installer menanyakan apakah isi folder yang tidak kosong boleh dihapus. Saya pilih Yes karena isi folder hanya `README.md` dan `.gitignore` bawaan GitHub, sedangkan folder `.git` tetap aman.
- Tampilan bawaan Vue (`main.css` dan komponen contoh) mengganggu tata letak, jadi `main.css` saya ganti dengan gaya sederhana dan komponen bawaan di `src/components/` saya hapus.