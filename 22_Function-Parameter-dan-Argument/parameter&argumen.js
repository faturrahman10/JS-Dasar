// PARAMETER adalah variabel yg ditulis didalam kurung pada saat function dibuat, digunakan untuk menampung nilai yg dikirim saat function dipanggil


// ARGUMEN adalah nilai yg dikirim ke parameter saat fungsi di panggil


// contoh :
function tambah(a,b) {
    return a+b;
}

var coba = tambah(5,10);
console.log(coba);
/*
keterangan :
a dan b adalah PARAMETER
5 dan 10 adalah ARGUMENT
artinya : 5 dan 10 akan dikirimkan ke a dan b, 5 masuk ke a, dan 10 masuk ke b
*/


// contoh lain ARGUMEN yg diganti dengan variabel :
var a = 10;
var b = 20;
var hasil = tambah(a,b); // a dan b disini merupakan ARGUMEN, lain lagi dengan a dan b yg berada pada function yg disebut PARAMETER
console.log(hasil);


// contoh lain ARGUMENT yg isinya di inputkan user
var c = parseInt(prompt("masukkan angka pertama : "));
var d = parseInt(prompt("masukkan angka kedua : "));
// CATATAN : parseInt() adalah fungsi untuk memaksa semua didalamnya menjadi int
var jumlah = tambah(c,d);
alert(jumlah);

// ARGUMETN bisa diberikan operasi matematik juga
var e = parseInt(prompt("masukkan angka pertama : "));
var f = parseInt(prompt("masukkan angka kedua : "));
// CATATAN : parseInt() adalah fungsi untuk memaksa semua didalamnya menjadi int
var jumlah = tambah(e*2,f*2);
alert(jumlah);


// didalam ARGUMENT juga bisa di isikan function lain
function kali (a,b) {
    return a*b;
}
var hasilKali = kali(tambah(1,2), tambah(2,3));
alert(hasilKali);


// kasus : bagaimana jika jumlah PARAMETER dan ARGUMEN nya tidak sesuai
// CATATAN : KHUSUS DI JS 
/*
- jika PARAMETER lebih sedikit dari ARGUMENT, maka ARGUMENT kelebihannya akan diabaikan
- jika PARAMETER lebih banyak dari ARGUMENT, maka PARAMETER kelebihannya akan di isi dengan nilai undefined
*/

// contoh ketika jumlah ARGUMENT lebih banyak dari PARAMETER nya :
var coba2 = tambah(5,10,20);
// maka angka 20 akan di abaikan

// contoh ketika jumalh PARAMETER lebih banyak dari argumentnya
function tambah2(a,b,c){
    return a + b;
}
var coba3 = tambah(5,10);
// maka nilai dari PARAMETER c adalah undefined 


// ARGUMENTS
// khusus di JS, ada variabel khusus yg bernama arguments
// arguments adalah array yg berisi nilai yg akan dikirim saat fungsi dipanggil

// contoh :
function tambah3(a,b) {
    return a + b;
}
var coba4 = tambah3(5,10,20);
// artinya : 
// - angka 20 akan diabaikan untuk function tambah3 karena 20nya tdk dipakai 
// - tetapi sebetulnya semua argumen itu selain di kirim ke parameter, juga di tampung ke dalam sebuah variabel yg dinamakan arguments
// contoh lain :
tambah3(5,10,20,"hi",false);
/*artinya : semua argumen ini akan di tampung ke dalam sebua variabel arguments dalam bentuk array :
arguments = [5,10,20,"hi",false]l; 
dan masing2 nilai ini punya yg namanya indeks */
// maka jika kita memiliki function :
function tambah4(){
    return arguments;
}
var coba5 = tambah4(5,10,20,"hi",false);
console.log(coba5);
// maka outpunye nanti akan berupa 5 buah arguments yg berada dlm indeks array 0-4 yaitu
// 0: 5
// 1: 10
// 2: 20
// 3: "hi"
// 4: false

// contoh penggunaan ARGUMENTS untuk menjumlahkan angka tampa menggunakan parameter lagi
function tambah5(){
    var hasil = 0;
    for (var i = 0; i < arguments.length; i++){ // arguments.length untuk mengetahui panjang arguments nya
        hasil += arguments[i];
    }
    return hasil;
}

var coba6 = tambah5(2,3,4,5);
// artinya : kita mengirim 4 ARGUMENT, tetapi tidak ada parameter, maka yg menampung nilainya nanti bukan PARAMETER, tetapi ARGUMENTpakeS, sehingga yg menangani nilainya bukan PARAMETER tetapi ARGUMENTpakeS
console.log(coba6);