// Memberi tahu mahasiswa bahwa script berhasil di-load
alert('Selamat datang di Website Profil UMKM Anda');

// Menyapa pengguna dengan nama usaha
const namaUMKM = 'Kopi Nusantara';
alert('Halo, pemilik ' + namaUMKM + '!');
alert('Terima kasih telah mengunjungi halaman profil usaha Anda.');

// Menampilkan informasi variabel di console
console.log('Nama UMKM:', namaUMKM);

// Demonstrasi variabel dan operator
let jumlahProduk = 3;
console.log('Jumlah produk awal:', jumlahProduk);

// Modifikasi jumlah produk menggunakan operator penjumlahan
jumlahProduk += 2;
console.log('Setelah penambahan produk baru:', jumlahProduk);

// Tambahan: penerapan variabel lain
let kopiArabika = 5;
let kopiRobusta = 3;
let kopiBlend = 2;

// Hitung total produk berdasarkan jenis
let totalJenisKopi = kopiArabika + kopiRobusta + kopiBlend;
console.log('Jumlah produk Arabika:', kopiArabika);
console.log('Jumlah produk Robusta:', kopiRobusta);
console.log('Jumlah produk Blend:', kopiBlend);
console.log('Total semua jenis kopi:', totalJenisKopi);

// Tambahan alert untuk menampilkan ringkasan kepada pengguna
alert('Saat ini, ' + namaUMKM + ' memiliki total ' + totalJenisKopi + ' varian kopi siap jual!');
alert('Tetap semangat mengembangkan usaha lokal!');





if (totalKopi > 10) {
  console.log('Stok kopi sangat banyak, pertahankan kualitas!');
} else if (totalKopi >= 5) {
  console.log('Stok kopi cukup, tetap pantau penjualan.');
} else {
  console.log('Stok menipis! Segera restok biji kopi.');
}

// ========================================
// FUNGSI
// ========================================
function hitungOmzet(harga, terjual) {
  return harga * terjual;
}

// Contoh penggunaan fungsi
let hargaPerBungkus = 45000;
let jumlahTerjual = 7;
let totalOmzet = hitungOmzet(hargaPerBungkus, jumlahTerjual);
console.log('Total omzet hari ini: Rp' + totalOmzet.toLocaleString());

// Penutup
alert('Usaha ' + namaUMKM + ' berjalan lancar dengan omzet Rp' + totalOmzet.toLocaleString());

