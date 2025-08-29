// PENGELOLAAN ANGKOT
/*
HAL YANG AKAN KITA BUAT :
- mengetahui siapa sopir angkotnya
- trayek dari angkot yg berjalan
- mengelola kas
- mengelola penumpang
    - penumpang naik
    - penumpang turun
*/

// MEMBUAT OBJECT ANGKOT
function Angkot(sopir, trayek, penumpang, kas){
    this.sopir = sopir;
    this.trayek = trayek;
    this.penumpang = penumpang;
    this.kas = kas;

    this.penumpangNaik = function(namaPenumpang){
        // memasukkan namaPenumpang ke array penumpang
        this.penumpang.push(namaPenumpang);
        // artinya : ketika penumpang naik, masukkan namanya siapa, lalu masukkan ke dlam array 
    }

    this.penumpangTurun = function(namaPenumpang,bayar){
        if (this.penumpang.length == 0){
            console.log("angkot masih kosong!");
            return false;
            // return false agar keluar dari method nya
        }

        for (var i = 0; i < this.penumpang.length; i++){
            if (this.penumpang[i] == namaPenumpang){
                this.penumpang[i] = undefined;
                this.kas += bayar;
                return this.penumpang;
                // jika ada nama penumpang yg akan turun, maka tempat duduknya akan kosong(undefined), lalu penumpang tersebut akan membayar dan akan dimasukkan ke dalam kas
            }
        }
    }
}
// instansiasi object baru
var angkot1 = new Angkot("Bang Sopir", ["enrekang","makassar"], [], 0);
var angkot2 = new Angkot("Bang Sopir2", ["enrekang","toraja"], [], 0);
// sekarang kita punya 2 angkot

// penumpang naik di angkot 1
angkot1.penumpangNaik("dia");
angkot1.penumpangNaik("kamu");
angkot1.penumpangTurun("kamu", 10000);