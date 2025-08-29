// SCOPE/lingkup variabel yaitu bagaimana sebuah variabel dapat diakses dalam program

// ADA 2 JENIS SCOPE
/*
1. ada bahasa pemrograman yg masuk ke dalam BLOCK SCOPE
        BLOCK SCOPE digumakan oleh bahasa pemrograman seperti C dan Java
        contoh dalam bahasa  C :
        int i = 2;
        if(i%2 == 0){
            bool genap = true;
        }
        if (genap){
            printf("genap");
        }
        program ini akan eror "genap undiclared" karena genap berada dalam block scope (berada didalam {}), artinya variabel yg berada didalam block scope HANYA BERLAKU DI DALAM BLOCK NYA SAJA, sehingga pengkondisian yg kedua tidak mengetahui dimana variabel genap

        TETAPI jika program tersebut dibuat kedalam JS, maka program terseBUT AKAN BERJALAN karena JS menggunakan konsep FUCNTION SCOPE
2. ada bahasa pemrograman yg masuk ke dalam FUNCTION SCOPE
*/
// contoh FUNCTION SCOPE menggunakan JS
/*
var a = 1; 
// ini disebut sebagai global / window scope, artinya variabel a bisa digunakan dimanapun di program kita

function test(){
    var b = 2;
}

test()
console.log(b); // ini akan eror "b is not defined" karena variabel b itu FUNCTION SCOPE, artinya variabel b hanya bisa digunakan didalam function dia berada
*/

// contoh kasus lain :
var a = 1; // variabel global
function test(){
    var a = 2; // var a ini merupakan variabel lokal sehingga jika consolenya berada didalam function maka  outputnya adalah 2
    console.log(a); 
}
test();
console.log(a); // ini akan menappilkan output 1, console diluar function ini hanya bisa mengakses variabel global yaitu var a = 1, tetapi tidak bisa mengakses var a=2 karena var a=2 adalah variabel local

// contoh lain :
var b = 1;
function test2(){
    b = 2;
}
test2();
console.log(a);
// ARTINYA : test2 akan mengakses var b = 1 dan menimpanya dengan var b = 2 karena didalam test2 bukanlah variabel melainkan pendeklarasian b, lalu b yg berada di dalam test2 akan menimpa b yg berada di luar, maka jika b dipanggil menggunakan console, outputnya adalah 2 karena b=1 telah ditimpa b=2 yg berada di dalam test2

// contoh lain :
function test3(){
    a = 2;
}
test3();
console.log(a);
// ARTINYA : a yg berada didalam test3 akan mengecek apakah ada pendeklarasian a sebagai variabel local ataupun variabel global, jika keduanya tidak ada, maka JS AKAN OTOMATIS MEMBUATKAN var a DILUAR, sehingga a yg berada di dalam test3 akan menjadi variabel global

// contoh lain :
var c = 1;
function test4(a){
    console.log(a);
}
test(2);
// ARTINYA : saat test4 dipanggil dan argumen nya di isi dengan 2, maka angka 2 itu akan masuk ke parameter a, lalu parameter a akan di akses oleh console.log(a), maka output yg tampil adalah 2 

// contoh lain :
var d = 1;
function test5(d){
    console.log(d);
}
test5(d);
console.log(d);
// ARTINYA : pada saat pemanggilan test5 menggunakan argumen d, argumen d tersebut adalah variabel global, sehingga nilai dari argumen tersebut adalah 1, lalu nilai 1 tersebut akan dimasukkan ke dalam parameter d, sehingga parameter d akan menangkap nilai 1, sehingga d yg berada di dalam function yg merupakan variabel localakan memiliki nilai 1 juga, sehingga jika test5 dipanggil akan menghasilkan output 1, sedangkan console.log yg berada di luar function tetap mengambil d yg merupakan variabel global, karena dia tidak bisa mengakses d yg berada di function yg merupakan variabel local