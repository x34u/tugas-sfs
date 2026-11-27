produk = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"]

# 1. Cari apakah produk "Keyboard" ada di dalam daftar
ada_keyboard = "Keyboard" in produk
print('Produk "Keyboard" ada di daftar:', ada_keyboard)

# 2. Filter nama produk yang memiliki panjang nama lebih dari 5 karakter
produk_panjang = [x for x in produk if len(x) > 5]
print("Produk dengan panjang > 5 karakter:", produk_panjang)
