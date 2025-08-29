// CARA KERJA FUNCTION SECARA SEDERHANA
/*
1. input (masukkan bahan / material ke dalam function)
2. fucntion (lakukan sesuatu terhadap bahan / material tadi)
3. output (menghasilkan sesuatu)
*/


// function yg baik adalah fucntion yg hanya mengerjakan 1 hal saja


// FUNCTION
/*
- blok kode yg dibuat untuk melakukan tugas spesifik
- dapat dipanggil berulang kali
- memudahkan penelusuran kesalahan ataupun hal lainnya
- reusability (penggunaan ulang kode)
*/


// RETURN 
/*
- sebuah function biasanya mengembalikan sebuah nilai
- menggunakan keyword return, lalu diikuti dengan nilai kembaliannya
- kegunaannya adalah untuk memberitahu inpterpreter bahwa kita telah selelsai mengerjakan sesuatu dan inilah hasilnya
- setelah sampai pada keyword return, function akan berhenti berjalan
*/


// contoh kasus : ada 2 kubus, kubus a dan b, kita akan membuat program untuk menjumlahkan kedua kubus tersebut
// membuat function
function volumeDuaKubus(sA,sB){
    var total;
    var volumeA = sA*sA*sA;
    var volumeB = sB*sB*sB;

    total = volumeA + volumeB;

    return total;
}
// memanggil / menjalankan fucntion
var hasil = volumeDuaKubus(2,3);
// menampilkan nilai function
console.log(hasil);
