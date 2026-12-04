const barangLab = [
    "Keyboard",
    "Mouse",
    "Monitor",
    "Kabel HDMI"
];

// Tahap 1: Menampilkan Barang
function tampilkanBarang(daftarBarang) {
    console.log("\nDaftar Barang:");

    if (daftarBarang.length === 0) {
        console.log("Daftar barang kosong");
    } else {
        for (let i = 0; i < daftarBarang.length; i++) {
            console.log((i + 1) + ". " + daftarBarang[i]);
        }
    }

    console.log("Jumlah Barang: " + daftarBarang.length);
}

// Tahap 2: Menambahkan Barang
function tambahBarang(daftarBarang, namaBarang) {
    if (namaBarang === "" || namaBarang.trim() === "") {
        return false;
    }

    if (daftarBarang.includes(namaBarang)) {
        return false;
    }

    daftarBarang.push(namaBarang);
    return true;
}

// Tahap 3: Mencari Barang
function cariBarang(daftarBarang, namaBarang) {
    return daftarBarang.indexOf(namaBarang);
}

// Tahap 4: Menghapus Barang
function hapusBarang(daftarBarang, namaBarang) {
    let indeks = cariBarang(daftarBarang, namaBarang);

    if (indeks !== -1) {
        daftarBarang.splice(indeks, 1);
        return true;
    }

    return false;
}

// Tahap 5: Integrasi Seluruh Function
console.log("=== INVENTARIS LABORATORIUM ===");

console.log("\nDaftar Barang Awal:");
tampilkanBarang(barangLab);

console.log("\n[Tambah Barang]");
if (tambahBarang(barangLab, "Webcam")) {
    console.log("Webcam berhasil ditambahkan.");
} else {
    console.log("Penambahan barang gagal.");
}

console.log("\n[Cari Barang]");
let hasilCari = cariBarang(barangLab, "Monitor");

if (hasilCari !== -1) {
    console.log("Monitor ditemukan pada indeks " + hasilCari + ".");
} else {
    console.log("Monitor tidak ditemukan.");
}

console.log("\n[Hapus Barang]");
if (hapusBarang(barangLab, "Mouse")) {
    console.log("Mouse berhasil dihapus.");
} else {
    console.log("Mouse tidak ditemukan.");
}

console.log("\nDaftar Barang Terbaru:");
tampilkanBarang(barangLab);