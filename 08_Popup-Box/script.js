// popup box adalah sebuah window kecil pada browser kita yg dapat kita munculkan sebagai alat interaksi yg digunakan agar user dapat berdialok dengan halaman web

/*
ada 3 pop up box yg dapat kita gunakan yaitu :
- alert
- prompt
- confirm
*/

// - alert
alert("hello world");
//jika menggunakan sintax seperti ini, maka saat menampilkan web kita, akan muncul sebuah popup_box/window_kecil yg didalamnya terdapat kata yg kita masukkan kedalam sintax alert

//jika membuat alert yg lebih dari satu, maka akan muncul satu per satu di browser
alert("nama");
alert("saya");
alert("Fatur Rahman");
alert("saya");
alert("belajar");
alert("Java Script");


// - prompt
// promt sama saja dengan alert yaitu menampilkan popup box, tetapi prompt menampikan popupbox yg didalamnya ada textboxnya
prompt("masukkan nama : ");

//saat mengisi prompt, maka semua yg dimasukkan didalam prompt akan dikembalikan nilainya, mksdnya itu akan ada nilai yg diambil saat prompt nya di isi
//contoh agar kita dapat melihat apa yg dimasukkan kedalam prompt
var nama = prompt("masukkan nama : ");
alert(nama); // maka popoup alert akan menampilkan apa yg kita masukkan di prompt nama

// - confirm
// confirm digunakan untuk meminta konfirmasi dari user
confirm("kamu yakin ??");
// sama seperti prompt, confirm juga mengembalikan nilai, tetapi nilai yg dikembalikan adalah boolean yaitu true atau false, true jika kita menekan tombol ok dan false jika kita menekan tombol cancel
// contoh melihat true atau false :
var tes = confirm("yakin bro ??");
alert(tes);