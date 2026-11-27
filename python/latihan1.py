nilai_ujian = [60, 85, 40, 90, 75, 50, 95]

# 1. Cari apakah nilai 85 ada di dalam data beserta posisi index-nya
if 85 in nilai_ujian:
    index_85 = nilai_ujian.index(85)
    print(f"Nilai 85 ditemukan pada index ke-{index_85}")
else:
    print("Nilai 85 tidak ditemukan")

# 2. Saring nilai kategori lulus (>= 75) ke dalam array baru lalu cetak
nilai_lulus = [n for n in nilai_ujian if n >= 75]
print("Daftar nilai lulus:", nilai_lulus)
