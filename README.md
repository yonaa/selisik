# Selisik

Dari pertanyaan bisnis ke keputusan, dan setiap temuan punya bukti. Demo untuk holding fiktif dengan 27 perusahaan: https://yonaa.github.io/selisik/

Semua perusahaan, orang, dan angka di sini rekaan. Yang Anda ubah hanya tersimpan di browser Anda.

## Masalahnya

Alat pembuat laporan biasanya mulai dari templat dan daftar sumber yang dicentang, lalu berakhir sebagai dokumen. Tidak jelas kalimat mana berasal dari bukti mana, dan tidak ada keputusan di ujungnya.

    pertanyaan  ->  bukti  ->  temuan  ->  saran  ->  keputusan  ->  pantauan
                      ^                                                 |
                      +------------- dilihat lagi kalau lewat batas ----+

## Halaman

Bilah atas, ruang kerja di kiri, isi di tengah. Laporan terbagi dua: dokumennya, dan panel analisis di kanan.

| Halaman | Menjawab |
|---|---|
| Semua laporan | Mau memutuskan apa, dan laporan mana yang menunggu? |
| Laporan | Apa sarannya, apa buktinya, dan apa yang belum diketahui? |
| Laporan baru | Satu dialog. Jenis, sudut pandang, dan sumber terisi dari pertanyaannya |
| Pustaka konten | Sepuluh jenis laporan, lengkap dengan sumber yang disarankan |
| Menu | Tugas, bukti, peta relasi, pantauan, pengaturan, dan empat skenario terpandu |

## Cara menghitung

- **Keyakinan:** kepercayaan sumber x kesegaran. Bukti kedua dari sumber yang sama dihitung 35 persen. Bukti yang bertentangan menurunkan hasilnya.
- **Saran:** bersandar pada satu temuan utama. Kalau keyakinannya rendah, saran pindah ke pilihan yang lebih hati-hati.
- **Penjelasan:** yang paling sedikit dibantah menang.

Rumus ini belum diuji dengan keputusan nyata. Pakai sebagai petunjuk.

## Batasnya

- Aturan, bukan model AI. Pertanyaan dikenali dari kata kuncinya.
- Bukti yang salah menghasilkan saran yang salah.
- Hak akses hanya dijaga di browser, jadi belum aman untuk data asli.
- Tidak ada halaman masuk.

## Menjalankan

`sh build.sh` membuat `demo/index.html`. Tes: `JSDOM_PATH=... node smoke.js`.

Dua bahasa: tombol EN / ID di atas, tersimpan di `tb-lang`. Aplikasi ditulis dalam bahasa Indonesia; `src/en.js` menerjemahkan saat teks tampil. `PLAYWRIGHT=<folder berisi playwright> node bahasa.mjs` gagal kalau ada teks yang belum diterjemahkan.

Paragraf bebas: tekan **Ubah**, lalu **Tambah paragraf** di antara bagian laporan. Paragrafnya bertanda "Catatan penyusun", tidak memengaruhi saran atau keyakinan, dan ikut diunduh.
