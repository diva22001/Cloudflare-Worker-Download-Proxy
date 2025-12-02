# 🚀 Cloudflare Worker Download Proxy

### Simple Header-Based Proxy for File Downloads

Proyek ini adalah Cloudflare Worker yang berfungsi sebagai **proxy
download** dengan dukungan **custom headers**. Cocok untuk mengunduh
file dari server yang membutuhkan header tertentu seperti *Referer*,
*Origin*, *User-Agent*, dan lainnya.

Worker ini juga menyediakan halaman HTML responsif untuk menghasilkan
URL proxy secara otomatis.

------------------------------------------------------------------------

## ✨ Fitur Utama

### 🔁 Proxy Download dengan Custom Headers

-   Mendukung header custom via parameter `headers` (JSON)
-   Mendeskripsikan ulang request ke server target
-   Mendukung file besar (streaming mode)
-   Mengembalikan Content-Type, Content-Length, dan Content-Disposition
    asli

### 🖥️ Halaman UI Responsif

-   Input URL file target
-   Input headers dalam format JSON
-   Tombol generator → otomatis membuat link proxy
-   Desain bersih dan mobile-friendly

------------------------------------------------------------------------

## 📌 Cara Menggunakan

### 1️⃣ **Akses UI**

Buka:

    https://your-worker.workers.dev/

Masukkan: - URL file target - Header JSON (opsional)

Lalu klik **Generate Proxy Link**.

------------------------------------------------------------------------

### 2️⃣ **Gunakan Endpoint Proxy Manual**

Format:

    https://your-worker.workers.dev/?url=ENCODED_URL&headers=ENCODED_HEADERS

Contoh:

    /?url=https%3A%2F%2Fexample.com%2Ffile.mp4&headers=%7B%22Referer%22%3A%20%22https%3A%2F%2Fsite.com%22%7D

------------------------------------------------------------------------

## 💡 Contoh Headers JSON

``` json
{
  "Referer": "https://site.com",
  "Origin": "https://site.com",
  "User-Agent": "Mozilla/5.0"
}
```

------------------------------------------------------------------------

## 🚀 Deploy ke Cloudflare Workers

1.  Install Wrangler

``` bash
npm install -g wrangler
```

2.  Login

``` bash
wrangler login
```

3.  Deploy

``` bash
wrangler deploy worker.js
```

------------------------------------------------------------------------

## 📂 Struktur File

    worker.js
    └─ renderHTML()  → Halaman UI
       fetch()       → Proxy logic

------------------------------------------------------------------------

## ⚠️ Catatan

-   Worker ini hanya melakukan proxy request --- tidak menyimpan file.
-   Gunakan secara bijak dan sesuai hukum.
-   Header harus dalam format JSON valid.

------------------------------------------------------------------------

## 📜 Lisensi

MIT License --- bebas digunakan.
