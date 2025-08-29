//contoh kasus : angkot 1-6 berjalam dengan baik, angakot 7-10 sedanga tidak beroperasi
var jmlAngkot = 10;
var angkotBeroperasi = 6;
var noAngkot = 1;

while (noAngkot <= angkotBeroperasi) {
    console.log("Angkot No. " + noAngkot + " beroperasi dengan baik");
    noAngkot++;
}
for (noAngkot = angkotBeroperasi + 1; noAngkot <= jmlAngkot; noAngkot++) {
    console.log("Angkot No. " + noAngkot + " sedang tidak beroperrasi");
}