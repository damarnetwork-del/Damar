# Sirekap Damar Global Network - Aplikasi Desktop

Aplikasi ini sekarang dilengkapi dengan web server internal agar mudah dijalankan di komputer Windows dan macOS.

## Prasyarat

Anda perlu menginstal **Node.js** di komputer Anda. Node.js adalah lingkungan yang dibutuhkan untuk menjalankan server.

1.  Kunjungi [situs web resmi Node.js](https://nodejs.org/).
2.  Unduh versi **LTS** (Recommended For Most Users).
3.  Jalankan installer yang telah diunduh dan ikuti petunjuk di layar.

## Cara Menjalankan Aplikasi

Ikuti langkah-langkah ini setelah menginstal Node.js:

### Langkah 1: Buka Terminal atau Command Prompt

*   **Di Windows:** Tekan tombol `Windows`, ketik `cmd`, lalu tekan Enter untuk membuka **Command Prompt**.
*   **Di macOS:** Buka **Launchpad**, cari "Terminal", lalu klik untuk membukanya.

### Langkah 2: Navigasi ke Folder Aplikasi

Gunakan perintah `cd` untuk masuk ke folder tempat Anda menyimpan file-file aplikasi ini.

Contoh di Windows:
```bash
cd C:\Users\NamaAnda\Downloads\sirekap-dgn
```
Contoh di macOS:
```bash
cd /Users/NamaAnda/Documents/sirekap-dgn
```

### Langkah 3: Instal Dependensi Server

Di dalam terminal (di folder aplikasi), jalankan perintah berikut. Ini hanya perlu dilakukan **satu kali saja**.

```bash
npm install
```

Perintah ini akan mengunduh dan menginstal `express`, yaitu kerangka kerja server yang kita gunakan.

### Langkah 4: Jalankan Server

Setelah instalasi selesai, setiap kali Anda ingin menjalankan aplikasi, jalankan perintah ini dari folder aplikasi di terminal:

```bash
npm start
```

Anda akan melihat pesan seperti ini di terminal:
```
===============================================
  Sirekap DGN Server Berjalan
  Buka di browser: http://localhost:3000
===============================================
Tekan Ctrl + C untuk menghentikan server.
```

### Langkah 5: Buka Aplikasi di Browser

Buka browser web Anda (Chrome, Firefox, Safari, dll.) dan kunjungi alamat:

**http://localhost:3000**

Aplikasi Sirekap akan terbuka dan siap digunakan. Data Anda akan tetap tersimpan di browser seperti sebelumnya.

---

Untuk menghentikan server, kembali ke jendela terminal dan tekan `Ctrl + C`.
