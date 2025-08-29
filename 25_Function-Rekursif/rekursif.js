// REKURSIF / rekursi / rekursion adalah sebuah fungsi yg memanggil dirinya sendiri
// hati2 menggunakan rekursif karena bisa saja akan terus berulang tidak berujung, REKURSIF HARUS BERAKHIR DAN MENGHASILKAN NILAI

// contoh fungsi rekrusif yg akan terus-terusan memanggil dirinya sendiri :
/*
function tes(){
    return tes();
}
tes();

outputnya : eror "maximum call stack size exceede"
*/

// contoh lain rekursif :
// contoh jika menggunakan looping :
for (var i = 10; i >= 1; i--){
    console.log(i);
}
// jika di ubah menjadi fungsi rekursif :
/*
function tampilAngka(n) {
    console.log(n);
    return tampilAngka(n-1);
}
tampilAngka(10);
*/
// CATATAN : tetapi fungsi ini belum berhenti dan cara kita untuk memberhentikannya yaitu dengan menggunakan BASE CASE
// BASE CASE adalah kondisi dari rekrusif yg menghasilkan nilai
function tampilAngka(n) {
    //base case
    if(n===0){
        return;
        // artinya : jika nanti n nya == 0 maka return, return tidak diberikan nilai karena kita hanya ingin memberhentikan fungsinya
    }
    console.log(n);
    return tampilAngka(n-1);
}
tampilAngka(10);

// contoh lain : FAKTORIAL
// contoh jika menggunakan looping :
function faktorialLooping(n){
    var hasil = 1;
    for (var i = n; i > 0; i--){
        hasil *= i;
    }
    return hasil;
}
var lo = faktorialLooping(5);
console.log(lo);
// contoh jika menggunakan rekursif : 
function faktorialRekursif(n){
    if (n === 0) return 1;
    return n * faktorialRekursif(n-1);
}
var re = faktorialRekursif(5);
console.log(re);
// HASIL PENELUSURAN :
/*
faktorial(5)
5 * faktorial(4)
5 * (4 * faktorial(3))
5 * (4 * (3 * faktorial(2)))
5 * (4 * (3 * (2 * faktorial(1))))
5 * (4 * (3 * ( 2 * 1)))
5 * (4 * (3 * 2))
5 * (4 * 6)
5 * 24
120
*/

// CATATAN : SEMUA LOOPING BISA DIBUAT REKURSIFNYA, TETAPI TIDAK SEBALIKNYA

// IMPLEMENTASI REKURSIF
/*
- menggantikan looping
- bisa membuat deret fibonacci
- bisa melakukan pencarian dan penelusuran pada struktur data list dan tree
- digunakan bahasa pemrograman yg tidak memiliki perulangan
    contoh : Haskell, Erlang, Prolog, dll
- dll
*/