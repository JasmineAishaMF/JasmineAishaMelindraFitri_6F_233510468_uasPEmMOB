# KampusMarket 🛒

Aplikasi MVP marketplace jual-beli barang bekas mahasiswa, dibuat dengan
React Native + Expo. Data produk diambil dari API publik **DummyJSON**.

## Fitur yang sudah memenuhi ketentuan UAS

| Aspek | Implementasi |
|---|---|
| **Layout (Flexbox)** | 3 halaman utama: Login, Katalog Produk (Home), Detail Produk — semua pakai Flexbox + `useWindowDimensions` sehingga menyesuaikan ukuran layar. |
| **Komponen reusable** | `AppButton`, `InputField`, `ProductCard`, `StatusView` (4 komponen, dipakai berulang di banyak halaman). |
| **Lists** | `FlatList` 2 kolom untuk daftar produk & wishlist. |
| **State & Hooks** | `useState`, `useMemo`, `useCallback` untuk pencarian real-time + filter kategori tanpa lag. |
| **Form** | Login & Register dengan validasi nama, format email (regex), panjang password. |
| **Navigasi** | Bottom Tab (Home, Wishlist, Profil) di dalam Stack Navigator; wajib login dulu sebelum bisa akses tab utama. |
| **API** | `fetch` ke `https://dummyjson.com/products`, dengan status loading / sukses / gagal (tidak crash saat offline). |

## Struktur folder

```
KampusMarket/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── api/products.js          # semua request ke DummyJSON
    ├── context/AuthContext.js   # simulasi login/register + AsyncStorage
    ├── context/CartContext.js   # state wishlist
    ├── components/              # AppButton, InputField, ProductCard, StatusView
    ├── navigation/               # RootNavigator, MainTabNavigator
    └── screens/                  # Login, Register, Home, ProductDetail, Cart, Profile
```

## Cara menjalankan di Expo Go

1. **Ekstrak** folder `KampusMarket` ini, lalu buka terminal di dalamnya.

2. **Install dependency.** Karena versi Expo SDK terus berkembang, jalankan
   perintah berikut agar semua versi paket otomatis disesuaikan dengan SDK
   Expo Go yang terpasang di HP kamu saat ini:

   ```bash
   npm install
   npx expo install expo-status-bar react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs @expo/vector-icons
   ```

   (`npx expo install` akan otomatis memperbaiki versi paket jika tidak cocok
   dengan SDK Expo Go terbaru — cukup jalankan sekali.)

3. **Jalankan server Expo:**

   ```bash
   npx expo start
   ```

4. Buka aplikasi **Expo Go** di HP (Android/iOS), lalu **scan QR code** yang
   muncul di terminal / browser. Pastikan HP dan laptop berada di jaringan
   WiFi yang sama.

## Akun demo untuk login

DummyJSON menyediakan user uji coba, sudah diisi otomatis di form Login:

```
Username: emilys
Password: emilyspass
```

Kamu juga bisa membuat "akun baru" lewat halaman **Daftar Akun** (register)
— ini akan mengirim data ke endpoint simulasi DummyJSON
(`/users/add`), sesuai instruksi soal yang menyebutkan tidak perlu membuat
backend sendiri.

## Catatan pengembangan lebih lanjut

- Tambahkan halaman "Jual Barang" (form upload produk) jika ingin melengkapi
  sisi marketplace dua arah (jual & beli).
- Wishlist saat ini disimpan di memori (state), sehingga akan reset setiap
  aplikasi ditutup. Bisa dikembangkan memakai `AsyncStorage` seperti pada
  `AuthContext` jika ingin persisten.
