const nilaiPraktik = [80, 70, 90, 65, 75, 85];
const batasTuntas = 75;

// Tahap 1: Menampilkan Nilai
function tampilkanNilai(nilai) {
    console.log("\n=== NILAI PRAKTIK SISWA ===");

    for (let i = 0; i < nilai.length; i++) {
        console.log("Siswa " + (i + 1) + ": " + nilai[i]);
    }
}

// Tahap 2: Menghitung Rata-Rata
function hitungRataRata(nilai) {
    if (nilai.length === 0) {
        return 0;
    }

    let total = 0;

    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    return total / nilai.length;
}

// Tahap 3: Menghitung Jumlah Siswa Tuntas
function hitungJumlahTuntas(nilai, batas) {
    let jumlah = 0;

    for (let i = 0; i < nilai.length; i++) {
        if (nilai[i] >= batas) {
            jumlah++;
        }
    }

    return jumlah;
}

// Tahap 4: Menampilkan Rekapitulasi
tampilkanNilai(nilaiPraktik);

let rataRata = hitungRataRata(nilaiPraktik);
let jumlahTuntas = hitungJumlahTuntas(nilaiPraktik, batasTuntas);
let jumlahBelumTuntas = nilaiPraktik.length - jumlahTuntas;

console.log("\n=== REKAPITULASI ===");
console.log("Jumlah Siswa: " + nilaiPraktik.length);
console.log("Nilai Rata-rata: " + rataRata);
console.log("Jumlah Tuntas: " + jumlahTuntas);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);