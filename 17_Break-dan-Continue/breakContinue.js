/*
BREAK
break digunakan untuk menghentikan program
pada switch case, break digunakan untuk menghentikan case
pada perulangan, break digunakan untuk menghentikan perulangan

CONTINUE
contoh jika pada perulangan, continue digunakan untuk menghentikan perulangan saat ini lalu melanjutkan ke perulangan selanjutnya
*/

//contoh break :
var i = 1;
while (true) {
    console.log("perulangan ke-" + i);
    i++;
    if (i > 10){
        break;
    }
}

//contoh continue :
for (var i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue; // continue disini berarti jika i nya ganjil maka continue ke selanjutnya, artinya akan langsung dilanjutkan ke yg selanjutnya, atau bisa juga dikatakan langsung di next yg selanjutnya yaitu console.log("ganjil 1-5")
        console.log("genap" + i); // ini tidak akan dijalankan karena setelah continue, dia akan langsung next ke perulangan selanjutnya
    }
    console.log("ganjil " + i);
}