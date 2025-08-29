//menampilkan Hello World sebanyak 10 kali menggunakan perulangan while

//contoh invinite loop
/*
while(true){
    console.log("Hello World");
}
*/

// contoh lain
/*
var ulang = true;
while (ulang) { // artinya selama ulang bernilai true
    console.log("Hello World");
    ulang = confirm("lagi");
}
*/
// artinya selama kita confirm(ok).. maka akan terus melakukan perulangan sampai kita cancel pada popup confirm

// ATURAN PENULISAN WHILE :
/*
nilai awal
while(kondisi terminasi) {
    
    aksi

    inrement / dicrement
}
*/
//contoh :
var nilaiAwal = 1;
while(nilaiAwal<=10){
    console.log("Hello World " + nilaiAwal + "x");
    nilaiAwal++;
}
var i = 1;
while(i<=10){
    console.log("Hello World " + i + "x");
    i++;
}

/*
INTI DARI CARA WHILE MELAKUKAN LOOPING YAITU :
kondisinya dulu di cek, lalu melakukan looping, jadi jika di awal kondisinya memang sudah false maka perulangannya tidak akan berjalan
*/