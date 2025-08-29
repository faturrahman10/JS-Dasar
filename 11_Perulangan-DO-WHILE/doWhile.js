/*
INTI DARI CARA WHILE MELAKUKAN LOOPING YAITU :
melakukan looping terlebihdahulu, lalu mengecek kondisinya, maka jika kondisinya bernilai false, maka perulangannya akan tetapi dilakukan sebanyak 1 kali, karena perulangannya pertama di kerjakan lalu melihat kondisinya
*/

// ATURAN PENULISAN DO WHILE :
/*
nilai awal
do{
    aksi

    inrement / dicrement
}
(kondisi terminasi);
*/
//contoh :
var i = 1;
do {
    console.log("perulangan ke-" + i + " sedang berjalan");
    i++;
}
while(i <= 10);