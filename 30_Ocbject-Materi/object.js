// DEFINISI :
// Object adalah kumpulan nilai, yg memiliki nama
// Object adalah array, yg lebih sakti



// KENAPA KITA MESTI MENGGUNAKAN OBJECT :
// contoh kasus : misal kita akan membuat kumpulan data yg menjelaskan seorang mahasiswa(mahasiswa memiliki nilai yg melekat padanya, misal nama umur dll)

// jika menggunakan variabel biasa kita bisa buat dengan cara :
/*
// nama
var namaMhs = "fatur";
// umur
var umurMhs = 20;
// IPSemester
var IPSemester = [3.10, 3,05, 3.00, 3,00, 3.05];
// fungsi untuk mencari IPKumulatif
function IPKumulatif(IPSemester){
    var total = 0;
    for (var i = 0; i < IPSemester.length; i++){
        total += IPSemester[i];
    }
    return total/IPSemester.length;
}
MASALAH : masalahnya jika ada mahasiswa ke-2,, berarti kita harus MEMBUAT VARIABEL BARU
*/

// jika dibuat menggunakan array :
/*
// [nama, umur, IPSemester]
var mahasiswa = ["fatur", 20, [3.10, 3,05, 3.00, 3,00, 3.05]];
// fungsi untuk mencari IPKumulatif
function IPKumulatif(IPSemester){
    var total = 0;
    for (var i = 0; i < IPSemester.length; i++){
        total += IPSemester[i];
    }
    return total/IPSemester.length;
}
MASALAH : saat menggunakan array sedikit bisa diperbaiki, tetapi nantinya akan banyak MENGULANG BARIS-BARIS KODE
*/

// jika dibuat menggunakan object :
/*
var mahasiswa = {
    nama : "fatur",
    umur : 20,
    IPSemester : [3.10, 3,05, 3.00, 3,00, 3.05],
    IPKumulatif : function(){
        var total = 0;
        var ips = this.IPSemester;
        for (var i = 0; i < ips.length; i++){
            total += IPSemester[i];
        }
        return total/ips.length;
    }
}
// contoh memanggil object yg didalamnya ada fungsi untuk menghitung ipk
mahasiswa.IPKomulatif();
*/



// ANATOMI OBJECT / ISTILAH-ISTILAH DIDALAM OBJECT :
/*
var orang = {
    // properti (variabel didalam object, dipisahkan dengan koma(,))
    nama : "fatur",
    umur : 20,
    pekerjaan : "mahasiswa",
    // method (function yg ada di dalam object)  
    sapa : function() {
        return "hi nama saya " + this.nama + 
                " usia saya " + this.umur + " tahun, 
                dan saya adalah seorang " + this.pekerjaan;
    }
};
*/
// contoh membuat object :
var mhs = {
    nama : "fatur",
    umur : 20,
    pekerjaan : "mahasiswa",
    ips : [3.10, 3,05, 3.00, 3,00, 3.05],
    // bisa jg membuat object didalam onject
    alamat : {
        jalan : "Jl. batur no. 14",
        kota : "Makassar",
        provinsi : "Sulawesi Selatan"
    }
};
// membuat properti baru yg namanya nama untuk object mhs atau mengisi properti nama pada onject
// mhs.nama = "fatur";
// membuat properti baru yg namanya umur untuk object mhs atau mengisi properti nama pada onject
// mhs.umur = 20;

// contoh mengakses object :
console.log(mhs.nama);
console.log(mhs.umur);
console.log(mhs.pekerjaan);
console.log(mhs.ips);
// contoh memanggil salahsatu indeks pada array didalam object
console.log(mhs.ips[2]);
console.log(mhs.alamat);
// contoh mengakses object didalam object dengan memanggi salahsatu propertinya
console.log(mhs.alamat.jalan);
