// LATIHAN FUNCTION DAN ARRAY
// JURAGAN ANGKOT, PENGOLAAN PENUMPANG

/*
PENGELOLAAN PENUMPANG
1. kita akan kelola ketika "penumpang naik" angkot
    menggunakan fungsi :
    tambahPenumpang();
2. kita jg kelolo ketika "penumpang turun"
    menggunakan fungsi :
    hapusPenumpang();
*/

// FUNGSI tambahPenumpang();
/*
- akan menerima 2 parameter
    - parameter 1 = namaPenumpang
    - parameter 2 = array penumpang
- rules :
    - jika angkot kosong, penumpang duduk di kursi pertama
    - penumpang berikutnya, duduk di kursi selanjutnya secara berurutan
    - jika ada kursi kosong(karena penumpang turun), penumpang yg naik berikutnya akan duduk di kursi kosong terlebihdahulu
    - asumsi kursi tidak akan penuhh dan akan bertambah terus jika ada penumpang naik
    - nama penumpang tidak boleh sama, untuk menghindari kebingungan ketika nanti penumpang turun
*/
// PSEUDOCODENYA dan PROGRAMNYA:
var penumpang = [];
var tambahPenumpang = function(namaPenumpang,penumpang){
    // jika angkot kosong
    if (penumpang.length == 0){
        // tambahkan penumpang di awal array
        penumpang.push(namaPenumpang);
        // kembalikan isi array & keluar dari function
        return penumpang;
    }
    // else
    else{
        // telusuri seluruh kursi dari awal
        for ( var i = 0; i < penumpang.length; i++){
            // jika ada kursi kosong
            if (penumpang[i] == undefined){
                // tambah penumpang di kursi tersebut
                penumpang[i] = namaPenumpang;
                // kembalikan isi array & keluar dari function
                return penumpang;
            }
            // jika sudah ada nama yg sama
            else if (penumpang[i] == namaPenumpang){
                // tempikan pesan kesalahannya
                console.log("penumpang atas nama " + namaPenumpang + " sudah berada di dalam angkot");
                // kembalikan isi array & keluar dari function
                return penumpang;
            }
            // jika seluruh kursi terisi
            else if (i == penumpang.length-1){ // artinya : jika seluruh kursi telah di telusuri mulai dari i sampai penumpang.length-1(artinya : length itu jumlah elemen, tetapi kursi terakhir adalah indeks, jadi misal elemennya 3, maka indeks terakhir adalah 2, oleh karena itu ditulis penumpang.length-1)
                // tambah penumpang di akhir array
                penumpang.push(namaPenumpang);
                // kembalikan isi array & keluar dari function
                return penumpang;
            }
        }
    }
}


// FUNGSI hapusPenumpang();
/*
- Kn menerima 2 parameter
    - namaPenumpang
    - array penumpang
- rules :
    - jika angkot kosong, tampilkan pesan bahwa angkot kosong
    - jika ada penumpang yg namanya sesuai, hapus nama penumpang pada array dengan memberi nilai undefined
    - jika tidak ada penumpang yg namanya sesuai, tampilkan pesan kesalahan
*/
// PSEUDOCODENYA DAN PROGRAMNYA
var hapusPenumpang = function(namaPenumpang, penumpang){
    // jika angkot kosong
    if (penumpang.length == 0){
        // tampilkan pesan bahwa angkot kosong
        console.log("saat ini tidak ada penumpang di dalam angkot");
        // kembalikan isi array & keluar dari function
        return penumpang;
    }
    // else
    else {
        // telusuri seluruh kursi dari awal
        for (var i = 0; i < penumpang.length; i++){
            // jika nama penumpang sesuai
            if (penumpang[i] == namaPenumpang){
                // hapus penumpang dengan mengubah namanya
                penumpang[i] = undefined;
                // kembalikan isi array & keluar dari function
                return penumpang;
            }
            // jika tidak ada nama yg sesuai
            else if (i == penumpang.length-1){
                // tampilkan pesan kesalahan
                console.log("penumpang atas nama " + namaPenumpang + " tidak ada di dalam angkot");
                // kembalikan isi array & keluar dari function
                return penumpang;
            }
        }
    }
}

