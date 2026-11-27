// Latihan 1
const nilaiUjian = [60, 85, 40, 90, 75, 50, 95];
const index85 = nilaiUjian.indexOf(85);
const hasilCari85 = index85 !== -1
  ? `Nilai 85 ditemukan pada index ke-${index85}`
  : "Nilai 85 tidak ditemukan";
const nilaiLulus = nilaiUjian.filter((nilai) => nilai >= 75);

document.getElementById("output-lat1").innerHTML = `
  <div class="line"><span class="label">1. Searching:</span> ${hasilCari85}</div>
  <div class="line"><span class="label">2. Filtering (&gt;= 75):</span> [${nilaiLulus.join(", ")}]</div>
`;

// Latihan 2
const produk = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"];
const adaKeyboard = produk.includes("Keyboard");
const produkPanjang = produk.filter((x) => x.length > 5);

document.getElementById("output-lat2").innerHTML = `
  <div class="line"><span class="label">1. Searching ("Keyboard"):</span> ${adaKeyboard}</div>
  <div class="line"><span class="label">2. Filtering (length &gt; 5):</span> [${produkPanjang.map((p) => `"${p}"`).join(", ")}]</div>
`;

// Latihan 3
const suhu = [-3, 5, 0, -12, 8, 15, -1, 22];
const adaNol = suhu.includes(0);
const suhuPositif = suhu.filter((s) => s > 0);

document.getElementById("output-lat3").innerHTML = `
  <div class="line"><span class="label">1. Searching (0):</span> ${adaNol}</div>
  <div class="line"><span class="label">2. Filtering (&gt; 0):</span> [${suhuPositif.join(", ")}]</div>
`;
