// DEFINISI
// function adalah kunci utama pada JS yg membuat JS sangat power full
// function adalah sebuah sub-program / sub-routine yg dapat 'dipanggil' di bagian lain pada program
// function merupakan struktur dasar pembentuk dr JS
// disebut jg sebagai prosedur (kumpulan statement untuk melakukan tugas atau menghitung sebuah nilai)
// untuk menggunakan function. kita harus membuat terlebih dahulu function tersebut, lalu memanggilnya
// function termasuk kedalam First-Class Object


// KENAPA MENGGUNAKAN FUNCTION
/*
- reusability atau hanya dibuat sekali tetapi dapat dipanggil berulang-ulang
- dekomposisi / abstraksi artinya u/ menyembunyikan kompleksitas dari program yg dibuat
- modularitas artinya kita dapat lebih mudah dalam menelusuri permasalahan
*/


// KATEGORI FUNCTION
/*
- Built-in Function yaitu function yg sudah dibuatkan oleh JS
    kita tinggal memanggilnya saja
    contoh : 
    - alert();
    - confirm(); dll
    contoh yg terkait dengan STRING :
    charAt(), slice(), split(), toString(), toLowerCase(), toUpperCase(), dll
    link : https://www.w3schools.com/jsref/jsref_obj_string.asp
    contoh yg terkait dengan :Math
    sin(), cos(), tan(), random(), round(), floor(), ceil(), log(), dll
    link : https://www.w3schools.com/jsref/jsref_obj_math.asp
    dan masih banyak built-in lainnya

- User-Defined Function
    yaitu fungsi yg kita buat sendiri
    cara membuatnya yaitu :
    1. funakan keyword function
    2. lalu berikan nama functionnya (optional)
    3. didalam function kita bisa memberikan parameter/argument
        parameter disimpan didalam () setelah nama functionnya ditulis
        parameter boleh ada boleh tidak, jika ada boleh lebih dari 1
        jika lebih dari 1, pisahkan dengan koma(,)
    4. function body, dibungkus dengan{}
    5. function dapat mengembalikan nilai (return value) atau tidak 
*/


// CARA MEMBUAT USER-DEFINED FUNCTION :
/*
- Dengan deklarasi / function declaration
    contoh pendeklarasiannya : (program untuk menghitung penjumlahan dari 2 bilangan)
    function jumlahDuaBilangan(a,b){
        var total;
        total = a + b;

        return total;
    }
- Dengan ekspresi / function expression
    function expression itu kita menyimpan function ke dalam sebuah variabel
    contoh pendeklarasiannya : (program untuk menghitung penjumlahan dari 2 bilangan)
    var jumlahDuaBilangan = function(a,b){
        var total;
        total = a + b;

        return total;
    }
*/


// STRUKTUR FUNCTION
/*
keyword_"function" nama_function (parameter(optional)) {
    function body(isi fucntionnya)

    nilai kembalian/return value (optional)
}
*/

// MEMANGGIL / MENJALANKAN FUNCTION
/*
contoh pemanggilan function :
(disini saya menggunakan alert)
contoh :
alert(jumlahDuaBilangan(1,2))
CATATAN : didalam kurung merupakan nilai dari parameternya, bisa juga di ganti dengan variabel yg memiliki nilai, tergantung dari program yg kita buat
*/
