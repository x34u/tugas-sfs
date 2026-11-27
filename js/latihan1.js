const nilaiUjian = [60, 85, 40, 90, 75, 50, 95];

// 1. Cari nilai 85 beserta index-nya
const index85 = nilaiUjian.indexOf(85);
if (index85 !== -1) {
  console.log(`Nilai 85 ditemukan pada index ke-${index85}`);
} else {
  console.log("Nilai 85 tidak ditemukan");
}

// 2. Saring nilai lulus (>= 75) ke array baru dan cetak
const nilaiLulus = nilaiUjian.filter((nilai) => nilai >= 75);
console.log("Daftar nilai lulus:", nilaiLulus);
