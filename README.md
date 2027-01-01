# QC RnD Drink Saturasa

Aplikasi web QC untuk kunjungan store, dipakai staf RnD di tablet lewat GitHub Pages.

`index.html` berisi seluruh aplikasi, tanpa backend. Data tersimpan di browser tablet yang dipakai, jadi unduh Excel atau PDF secara berkala sebagai arsip.

## Skor

- Setiap menu dinilai 1–5 untuk aroma, rasa, dan tekstur.
- Skor akhir = (rata-rata nilai − 1) ÷ 4, dibulatkan ke bawah. Semua nilai 1 menjadi 0%, rata-rata 4 menjadi 75%, semua nilai 5 menjadi 100%.
- Target skor akhir 75%. Ubah lewat `TARGET` di `index.html`.
- Yang disimpan adalah nilai 1–5, sehingga skor kunjungan lama ikut dihitung dengan rumus ini.
