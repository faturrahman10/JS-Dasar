// MANIPULASI ARRAY

// 1. MENAMBAH ISI ARRAY
/*
var arr = [];
arr[0] = "fatur";
arr[1] = "rahman";
arr[2] = "faturrahman"
*/
// 2. MENGHAPUS ISI ARRAY
/*
var arr = ["fatur", "rahman"];
arr[1] = undefined;
*/
// 3. MENAMPILKAN ISI ARRAY
var arr = ["fatur", "rahman"];
for (var i = 0; i < arr.length; i++) {
    // method .length untuk menghitung jumlah elemen di array
    console.log("mahasiswa ke-" + (i + 1) + ":" + arr[i]);
}

// METHOD ARRAY PADA JAVA SCRIPT
// 1. - .length
//    untuk mengetahui jumlah elemen pada array
// contohnya di atas....

// 2. - .join
//    adalah method yg menggabungkan seluruh isi arary dan mengubahnya menjadi string
// conoh :
var arr2 = ["fatur", "rahman"];
console.log(arr2.join()); // secara defauult akan memisahkan menggunakan koma","
// catatan : untuk menentukan setiap elemen dipisahkan dengan apa, kita bisa menggantinya dengan mengisi kurung setelah sintax .join, contoh :
console.log(arr2.join("-"));

// 3. .push, .pop, .shift, .unshift
//    digunakan untuk menambah atau menghapus elemen array
//    CATATAN : SHIFT dan POP benar2 MENGHILANGKAN ELEMENNYA, BUKAN MENGUBAHNYA MENJADI UNDIFINED

// - push"dorong" = digunakan untuk menambah elemen-baru array di AKHIR ARRAY NYA
// CATATATAN : saat menggunakan push, kita bisa menambahkan langsung lebih dari 1 elemen
arr2.push("Hello");
console.log(arr2.join());

// - pop = menghilangkan elemen dari sebuah array dimulay dari AKHIR ARRAY NYA
arr2.pop();
console.log(arr2.join());
// - unshift = digunakan untuk menambah elemen-baru array di AWAL ARRAY NYA
arr2.unshift("Hello");
console.log(arr2.join());

// - shift = menghilangkan elemen dari sebuah array dimulay dari AWAL ARRAY NYA
arr2.shift();
console.log(arr2.join());

// 3. slice dan splice
//     - splice menyambung atau menambal, atau menyisipkan sebuah elemen ditengah2 array
// sintaxnya :
// splice(indeksAwal, mauDihapusBerapa, elemenBaru1, elemenBaru2, ....)
// contoh :
var arr3 = ["javaScript", "mySQL", "php"];
arr3.splice(2, 0, "c++");
// artinya : dimulai dari indeks ke-2(berarti setelah mySQL), lalu tidak ada elemen yg dihapus, lalu tambahkan "c++" dimulai dari indeks ke-2
console.log(arr3.join());
// contoh lain :
var arr4 = ["python", "nodeJS", "react"];
arr4.splice(1, 2, "photoShop");
// artinya : dimulai dari indeks ke-1(berarti setelah python), lalu menghapus 2 elemen dimulai dari indeks ke-1(berarti nodeJS dan react), lalu tambahkan "photoShop" dimulai dari indeks ke-1
console.log(arr4.join());

//     - slice digunakan ketika kita ingin mengambil beberapa bagian pada array untuk menjadi array yg baru
// sintaxnya :
// slice(di iris mulai indeks ke berapa, akhirnya indeks ke berapa);
// CATATAN : indeks awal akan terbawa ke indeks yg baru tetapi indeks akhir tidak. contoh : jika ingin mengiris indeks 1 dan 2, berarti yg ditulis adalah slice(1,3) karena 3 tidak di ambil
var arr5 = ["javaScript", "php", "nodeJS", "mySQL", "python", "java"];
var arr6 = arr5.slice(4, 6);
console.log(arr6.join());

// 4. foreach dan map
// digunakan untuk melakukan looping pada array

// - foreach(untuk setiap)
var angka = [1, 2, 3, 4, 5, 6, 7, 8];
// jika menggunakan for :
// for (var i = 0; i < angka.length; i++){
//     console.log(angka[i]);
// }
// jika menggunakan foreach :
angka.forEach(function (e) {
    console.log(e);
});
// artinya : untuk setiap elemen yg ada pada array angka, lakukan fungsi berikut ini

// bisa jg dengan cara :
// var cetak = function(i){
//     console.log(i);
// }
// angka.forEach(cetak);

// contoh lain :
arr5.forEach(function (e, i) {
    console.log("bahasa pemrograman ke-" + (i + 1) + " dengan nama " + e);
});
// artinya : e mengacu pada elementnya, i mengacu pada indeksnya

// - map
// map mengembalikan array tapi foreach tidak
// map bisa return nilai tetapi foreach tidak
var angka2 = angka.map(function (e) {
    return e * 2;
});
console.log(angka2.join(" - "));

// 5. sort
// untuk mengurutkan array
var angkaBaru = [4, 6, 3, 7, 5, 3, 5, 3];
console.log("sebelum di urutkan : \n" + angkaBaru.join(" - "));
angkaBaru.sort();
console.log("setelah di urutkan : \n" + angkaBaru.join(" - "));

// contoh kasus jika ada angka 10 dan 20
var angkaBaru2 = [1, 3, 11, 25, 13, 9, 9, 2, 5, 10, 20];
angkaBaru2.sort();
console.log("contoh kasus sebelum diperbaiki : \n" + angkaBaru2.join(" - "));
// untuk menangani kasusnya kita menggunakan "function perbandingan angka" nya :
angkaBaru2.sort(function (a, b) {
    return a - b;
});
console.log("contoh kasus setelah diperbaiki : \n" + angkaBaru2.join(" - "));

// 6. filter dan find
// digunakan untuk mencari elemen pada array
// perbedaannya,
// - find mengembalikan 1 nilai
// - filter mengembalikan banyak nilai

// - filter
// bisa mengembalikan banyak nilai
// fungsinya untuk mencari nilai pada array dan mengembalikan nilainya dalam bentuk array
var angka3 = [1, 2, 5, 4, 6, 3, 10, 9, 8, 20];
var cari = angka3.filter(function (e) {
    return e == 5;
    // bisa juga return e > 5;
});
// artinya : kita akan memfilter angka dalam array, apakah ada nilai 5 didalamnya
console.log(angka3.join());

// - find
// hanya bisa mengembalikan 1 nilai
// fungsinya untuk mencari nilai pada array tetapi mengembalikan nilainya tidak dalam bentuk array
cari = angka3.find(function (e) {
    return e > 5;
});
// CATATAN : walaupun jumlah angka yg lebih dari 5 itu lebih dari 1, jika menggunakan find, maka yg ditampilkan hanya 1 angka yaitu angka yg pertama di temukan
console.log(cari);

// MASIH BANYAK METHOD YG LAINYA, BISA DIPELAJADI DI
// link : https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
