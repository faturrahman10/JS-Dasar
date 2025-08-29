// kasus sama dengan angkot3, tetapi angkot 8 dan 10 sudah keluar dari bengkel dan sedang kejar setoran atau lembur, lalu angkot 5 juga ingin bekerja lembur
var jmlAngkot = 10;
var angkotBeroperasi = 6;
var noAngkot = 1;

for (noAngkot = 1; noAngkot <= jmlAngkot; noAngkot++) {
    if (noAngkot <= angkotBeroperasi && noAngkot != 5) {
        console.log("Angkot No. " + noAngkot + " beroperasi dengan baik");
    } else if (noAngkot === 8 || noAngkot === 10) {
        console.log("Angkot No. " + noAngkot + " sedang lembur");
    } else {
        console.log("Angkot No. " + noAngkot + " sedang tidak beroperasi");
    }
}
