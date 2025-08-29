// contoh membuat perulangan pada 5 kali *
// mencetak secara vertical
var s = ""; // membuat string kosong untuk dijumlahkan nanti dengan string bintang
for (var i=0; i<5; i++){
    s += "*";
}
console.log(s);

console.log("\n\n");

//mencetak secara horizontal
var st = "";
for (var i=0; i<5; i++){
    st += "*";
    st += "\n";
}
console.log(st);

console.log("\n\n");

// membuat bintang 10 baris tetapi tiap baris berisi 5 bintang
var str = "";
for (var i=0; i<10; i++){ // perulangan untuk mengulang baris
    for(var j=0; j<5; j++){// perulangan untuk mengulang berapa bintang yg akan di cetak dalam 1 baris
        str += "*";
    }
    str += "\n"; 
}
console.log(str);

// baris pertama bintangnya 1, baris 2 bintangnya 2, sampai baris ke 10
var stri = "";
for (var i=0; i<10; i++){
    for(var j=0; j<=i; j++){ 
        // diganti dengan i karena yg kita akan kita buat yaitu jumlah tiap bintang pada setiap baris sesuai dengan no baris nya. ingat perulangan i untuk menentukan jumlah baris nya
        // lalu ditambahkan = pada j<=i, karena jika tidak ditambahkan maka perulangan pertama akan false (0 < 0) sehingga baris pertama akan kosong, olehkarena itu ditambahkan = agar true (0 <= 0) sehingga perintah s += "*" pada baris pertama bisa dijalankan
        stri += "*";
    }
    stri += "\n"; 
}
console.log(stri);

// baris pertama bintangnya ada 10, kedua bintangnya 9, sampai ke 10 bintangnya 1
var strin = "";
for (var i=10; i<0; i--){
    // caranya yaitu dilakukan perulangan mundur, agar di awalnya i nya ada 10, sehingga di perulangan ke 2 nanti * nya akan di ulang sebanyak 10 kali
    for(var j=0; j<=i; j++){ 
        // = pada j <= i dihilangkan, agar hanya melakukan perulangan sebanyak 10 kali, karena jika ditambahkan =, maka nantinya akan melakukan perulangan sebanyak 11 kali
        strin += "*";
    }
    strin += "\n"; 
}
console.log(strin);
