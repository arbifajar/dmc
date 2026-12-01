# Profil sekolah DMC — paket Laravel

Laman profil responsif berbasis Blade, CSS, dan JavaScript mandiri. Tidak membutuhkan npm, Tailwind, database, atau paket Composer tambahan. Ditujukan untuk proyek Laravel yang sudah ada. Paket ini bukan instalasi framework Laravel.

## Lihat hasil

Buka `pratinjau.html` di browser. Semua aset berasal dari folder `public/school-profile`; pertahankan susunan folder saat mengekstrak ZIP. Pratinjau adalah salinan; ubah Blade sebagai sumber utama, bukan HTML pratinjau.

## Pasang pada proyek Laravel

1. Salin `resources/views/school-profile.blade.php` ke lokasi yang sama pada proyek.
2. Salin folder `public/school-profile` ke dalam folder `public` proyek.
3. Di `routes/web.php`, ganti hanya rute beranda bawaan yang menampilkan `welcome` dengan:

```php
Route::view('/', 'school-profile')->name('home');
```

Gunakan `Illuminate\Support\Facades\Route` seperti berkas routes Laravel bawaan. Jangan menambahkan dua rute `/`. Pertahankan rute lain dan sesuaikan nama `home` apabila sudah digunakan.

4. Jalankan dari direktori proyek:

```sh
php artisan view:clear
php artisan route:list --path=/
php artisan serve
```

Periksa beranda pada alamat yang ditampilkan. Pada server produksi, document root harus mengarah ke direktori `public` Laravel. Aset memakai URL `/school-profile/...`, sesuai website yang berjalan di root domain seperti `dmc.sch.id`. Untuk deployment pada subdirektori, sesuaikan URL menjadi helper `asset()` Laravel.

## Isi laman

- Identitas, visi dan tujuh misi resmi, kepala sekolah, NPSN, yayasan.
- TJKT, MPLB, dan TO dengan penjelasan fokus sepeda motor.
- Pribadi Muttaqin dan Sekolah Pencetak Wirausahawan.
- Dokumentasi asli penghargaan kebersihan dan doa saat upacara.
- SPMB 2027/2028, konsultasi jurusan melalui WhatsApp, kunjungan sekolah.
- FAQ, alamat, jam layanan, email, Google Maps dan empat media sosial.

## Memperbarui isi

- Teks: `resources/views/school-profile.blade.php`.
- Warna dan tata letak: `public/school-profile/style.css`.
- Menu ponsel: `public/school-profile/app.js`.
- Foto/logo: `public/school-profile/images`.

Informasi SPMB menggunakan data yang diberikan sekolah. Perbarui tahun ajaran, periode gelombang, jam layanan, dan persyaratan ketika kebijakan berubah. Biaya, sertifikasi, kemitraan dan akreditasi tidak diklaim karena belum tersedia/ditunda. Laman belum memiliki panel admin atau formulir penyimpanan data calon siswa; tombol konsultasi menuju WhatsApp resmi.

Foto asli hanya dipasang dengan crop tampilan CSS dan optimasi ukuran, tanpa rekonstruksi wajah/tubuh. Foto penghargaan diberi konteks juara kebersihan XII MPLB. Foto doa merupakan dokumentasi upacara, bukan dokumentasi tahsin.

## Validasi pada 1 Desember 2026

- Pemeriksaan sintaks PHP pada Blade dan router pratinjau lulus.
- Pemeriksaan sintaks JavaScript lulus.
- Pratinjau berhasil dilayani PHP dan dibuka di browser.
- Menu ponsel buka/tutup dan navigasi anchor berhasil.
- FAQ konsentrasi sepeda motor berhasil dibuka.
- Seluruh gambar berhasil termuat; tidak ditemukan luapan horizontal pada pemeriksaan desktop dan lebar ponsel.
- Lima tautan WhatsApp mengarah ke 6285162692532.
- Belum diuji melalui runtime proyek Laravel tujuan karena lokasinya belum diberikan. Belum dipasang atau diterbitkan ke domain sekolah.

`preview.php` hanya router pemeriksaan lokal, tidak perlu disalin ke proyek produksi. Pratinjau lokal opsional: `php -S 127.0.0.1:8766 -t public preview.php`.
