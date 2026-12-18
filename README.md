# Wills Coffee Indonesia

Official website V4 — redesign (branch `redesign-v4`, belum dipasang ke `main`).

GitHub Pages: deploy branch `main` from `/ (root)`. Branch ini tidak tayang sampai owner menyetujui dan di-merge ke `main`.

## Yang berubah di V4
- Desain ulang: latar putih dengan aksen merah Wills, hero gelombang merah berisi produk, Menu Favorit, Cara Pesan, pita merah "Kenapa Wills?", font Carlito (mirip Calibri).
- Bagian baru: pintasan (cocok untuk link bio Instagram), "Pilihan harian" dengan foto produk, kalkulator "Hitung ngopi sebulan", galeri, Instagram, FAQ.
- Outlet: semua outlet punya tombol Maps (link asli bila ada, selain itu pencarian Google Maps), jam buka Pasar Rebo 10.00–22.00, nama CKBR disamakan dengan registry: Cikampek Barat.
- Klaim "bersertifikat halal" dihapus sampai ada bukti sertifikat.
- Performa: gambar tidak lagi ditanam base64 (index.html 610 KB → ±60 KB), gambar lazy-load, font self-hosted (OFL).
- SEO: meta description, Open Graph + gambar `assets/img/og-image.jpg`, canonical, data terstruktur schema.org (Organization + CafeOrCoffeeShop per outlet).
- Alur keranjang → WhatsApp outlet dan form Wedding & Event tetap sama.

Menu dan data outlet tetap snapshot statis di `index.html`; sinkronisasi real-time dengan Master Core belum diaktifkan.

The former Cipaisan cashier shell is preserved in branch `backup-kasir-cipaisan-20261129`.
