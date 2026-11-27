const produk = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"];

// 1. Cari apakah produk "Keyboard" ada di dalam daftar
const adaKeyboard = produk.includes("Keyboard");
console.log('Produk "Keyboard" ada di daftar:', adaKeyboard);

// 2. Filter nama produk dengan panjang > 5 karakter
const produkPanjang = produk.filter((x) => x.length > 5);
console.log("Produk dengan panjang > 5 karakter:", produkPanjang);
