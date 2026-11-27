suhu = [-3, 5, 0, -12, 8, 15, -1, 22]

# 1. Cari apakah nilai 0 ada di dalam array data
ada_nol = 0 in suhu
print("Nilai 0 ada di dalam array:", ada_nol)

# 2. Filter hanya nilai suhu yang positif (> 0)
suhu_positif = [s for s in suhu if s > 0]
print("Nilai suhu positif (> 0):", suhu_positif)
