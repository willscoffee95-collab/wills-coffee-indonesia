WILLS KASIR CIPAISAN — PWA PILOT v1

TARGET KASIR
https://script.google.com/macros/s/AKfycbyOcJvoJm6CgFc-6Qv7mrAeG2N0FFt9b2XXz1w8iiuJP61I8_xqqcg9TJ9qmAJJE7mEIA/exec?app=kasir

HASIL YANG DIHARAPKAN
- Setelah di-host HTTPS dan DIPASANG ke Home Screen Android, aplikasi dibuka dalam mode standalone.
- Address bar Chrome / URL script.google.com tidak tampil.
- Ada ikon Wills Kasir dan splash screen.
- Kasir Apps Script tetap menjadi mesin utama di dalam app shell.
- Code.gs dan Kasir.html outlet tidak diubah oleh paket ini.

CARA COBA
1. Upload seluruh isi folder ini ke static hosting HTTPS (mis. Cloudflare Pages / hosting domain Wills).
2. Buka URL hosting tersebut di Chrome Android.
3. Pilih "Install app" / "Tambahkan ke layar utama". Jika kartu "Pasang Wills Kasir" muncul, tekan Pasang.
4. Tutup Chrome.
5. Buka ikon "Wills Kasir" dari Home Screen.
6. Pastikan address bar Chrome sudah hilang.
7. QA login barista, transaksi, pembatalan, RawBT, dan cash drawer.

PENTING
- Jangan membuka URL hosting hanya dari tab Chrome lalu menilai full-screen. Harus benar-benar dipasang sebagai PWA dan dibuka dari ikon Home Screen.
- Banner biru "Aplikasi ini dibuat oleh pengguna Google Apps Script" berasal dari halaman Apps Script. Karena tahap ini membungkus Apps Script, banner tersebut masih mungkin terlihat di dalam konten. Kalau itu masih muncul, tahap berikutnya adalah frontend Wills mandiri/white-label; bukan sekadar PWA wrapper.
- PWA ini memerlukan internet untuk data kasir. Service worker hanya menyimpan shell/icon.
- Jangan jalankan Setup/Reset/Sinkronisasi apa pun untuk memasang PWA ini.
