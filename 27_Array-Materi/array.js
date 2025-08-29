// ARRAY SECARA UMUM adalah susunan seistematis dari objek2 yg serupa
// ARRAY DALAM DUNIA PTOGRAMING adalah tipe data yg digunakan untuk mendesktipsikan kumpulan elemen (nilai atau variabel), yg tiap2 elemennya memiliki indeks
// ARRAY = variabel yg bisa menampung lebih dari 1 nilai


/*
CONTOH PENDEKLARASIAN ARRAY : 
var hari = ["senin", "selasa"];
var mhs = ["fatur", "rahman"];
*/


// KENAPA BUTUH ARRAY : 
/*
- untuk mempermudah pengelolaan nilai/value/data
    mempermudah dalam penelusuran dan pencarian
- menajemen memory
    dengan menggunakan array, kita tidak perlu membuat banyak variabel
*/


// KARAKTERISTIK ARRAY : 
/*
- array disebut juga VARIABEL JAMAK, yg mempunyai banyak elemen dan diacu dengan nama yg sama
- array juga biasa disebut "kumpulan pasangan key dan nilai/key and value pair"
    - key adalah indeks pada array ydengan tipe integer yg dimuali dari 0
- array pd JS bertipe object
- array pd JS memiliki fungsi / method length untuk menghitung jumlah elemen di dalamnya
- di JS elemen pd array boleh memiliki tipe data yg berbeda
*/

// KEY AND VALUE PAIR
/*
dalam membuat array bayangkan ada deretan kotak, yg setiap kotak memiliki indeks yg berbeda dan indeksnya dimulai dari 0,1,2,3 dst

var binatang = ["kucing", "kelinci", "monyet", "panda", "koala", "sapi"];
console.log(binatang[4]);
artinya : saya mau menampilkan array binatang yg memiliki indeks 4

KEY : INDEKS-NYA
VALUE : ELEMEN-NYA
*/

// ARRAY BERTIPE OBJECT
/*
- MEMILIKI METHOD length
misal :
console.log(binatang.length);
artinya : akan menghasilkan ada berapa jumlah elemen pada array binatang

CATATAN : JUMLAH ELEMEN TIDAK SAMA DENGAN JUMLAH INDEKS
jumlah elemen = 6
jumlah indeks = 5
*/

// DI JAVASCRIPT ELEMEN PADA ARRAY BOLEH BEDA TIPE
/*
contoh array yg memiliki elemen dengan tipe data berbeda :
var arr = ["teks",2,false];

array juga bisa MENYIMPAN FUNCTION
contoh :
var myFunc = function(){
    alert("Hello World");
}
var arr2 = ["teks",2,false,myFunc];

KITA BISA MENYIMPAN ARRAY DI DALAM ARRAY :
ini dinamakan ARRAY MULTI DIMENSI
contoh :
var arr3 = ["teks",2,false,myFunc,[4,5,6]];

cara menampilkan angka 5 ke dalam console :
console.log(arr3[4][1]);
artinya : kita memanggil angka 5 yg berada di dalam INDEKS KE-4, dan didalam INDEKS KE-4 ada array lagi dan angka 5 nya berada di INDEKS KE-1
*/