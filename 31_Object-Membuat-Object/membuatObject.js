// CARA MEMBUAT OBJECT
/*
1. object literal
2. function declaration
3. constructor function (keyword new)
4. onject.create()
*/



// PERBEDAAN DAN CARA MEMBUATNYA
// 1. Object Literal
var mhs1 = {
    // key : nilainya
    nama : "fatur rahman",
    nim : "0090",
    email : "xxxxxx@gmail.com",
    jurusan : "Teknik Informatika"
}
var mhs2 = {
    // key : nilainya
    nama : "dia",
    nim : "0090",
    email : "xxxxxx@gmail.com",
    jurusan : "Farmasi"
}



// 2. Function Declaration
function buatObjectMahasiswa(nama,nim,email,jurusan){
    // delarasi obejctnya
    var mhs = {};
    mhs.nama = nama;
    mhs.nim = nim;
    mhs.email = email;
    mhs.jurusan = jurusan;

    return mhs;
}
// cara mengisi objectnya
var mhs3 = buatObjectMahasiswa("fatur", "0090", "xxxxxx@gmail.com","Teknik Informatika");



// 3. constructor  function (keyword new)
// constructor adalah function yg khusus untuk membuat object
// untuk membedakan fungtion declaration dan constructor BIASANYA NAMA FUNCTION YG MENGGUNAKAN CONSTRUCTOR MENGGUNAKAN HURUF BESAR
function Mahasiswa(nama,nim,email,jurusan){
    // anggap saja kita memiliki var this = {};
    this.nama = nama;
    this.nim = nim;
    this.email = email;
    this.jurusan = jurusan;
    // anggap saja kita memiliki return this;
}
// cara memanggilnya menggunakan keyword new
var mhs4 = new Mahasiswa("fatur", "0090", "xxxxxx@gmail.com","Teknik Informatika");