# Menyambungkan aplikasi ke Firebase

Selama `FIREBASE_CONFIG` di `index.html` masih `null`, data hanya tersimpan di tablet masing-masing. Langkah di bawah dikerjakan sekali oleh pengelola. Paket gratis (Spark) cukup dan tidak meminta kartu pembayaran.

1. Buka https://console.firebase.google.com, masuk dengan akun Google kantor, lalu buat project, misalnya `qc-rnd-saturasa`. Google Analytics tidak perlu.
2. Buka **Authentication**, aktifkan metode **Email/Password**, lalu tambahkan satu akun per staf di tab **Users**. Salin **User UID** tiap akun.
3. Buka **Firestore Database**, buat database edisi **Standard** dengan lokasi `asia-southeast2` (Jakarta) dan **production mode**. Lokasi tidak bisa diubah setelah dibuat.
4. Di Firestore, buka tab **Rules**, ganti seluruh isinya dengan isi `firestore.rules`, lalu **Publish**.
5. Di tab **Data**, buat koleksi bernama `staf`. Untuk tiap staf, tambahkan satu dokumen dengan **Document ID** berisi User UID tadi dan satu kolom `nama`.
6. Buka **Project settings > Your apps**, daftarkan aplikasi **Web** tanpa Firebase Hosting, lalu salin isi `firebaseConfig`.
7. Tempel isi itu di `index.html` menggantikan `null` pada `const FIREBASE_CONFIG=null;`.

Nilai `firebaseConfig` boleh publik. Kata sandi staf tidak boleh ditulis di GitHub.

## Mengelola staf

- Staf baru: ulangi langkah 2 dan 5.
- Staf keluar: hapus dokumennya di koleksi `staf`, lalu hapus akunnya di Authentication.

## Yang perlu diketahui

- Jika dua tablet sama-sama offline dan mengisi store serta bulan yang sama, isian yang terkirim terakhir yang dipakai. Peringatan hanya muncul jika tablet sudah menerima isian yang lain.
- Paket gratis tidak punya cadangan otomatis. Unduh Excel tiap bulan sebagai arsip.
- Aplikasi tidak bisa menghapus data QC. Penghapusan hanya lewat Firebase Console.
