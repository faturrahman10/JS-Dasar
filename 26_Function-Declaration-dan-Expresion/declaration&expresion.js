/*
CARA PENULISAN FUNCTION :
- Function Declaration
- Function Expression
*/

// PERBEDAAN CARA PENULISAN
/*
- Function Declaration 
    function identifier (parameter(optional)) {FunctionBody}
- Function Expression
    fucntion identifier(optional) (parameter(optional)) {FunctionBody}
    artinya : fucntion yg ditulilis dengan cara Expression bisa saja tidak memiliki nama 
*/

// CONTOH FUNCTION DECLARATION 
function tampilPesan (nama){
    alert("halo " + nama);
}

// CONTOH FUNCTION EXPRESSION
// CATATAN : function dikatakan Function Expression, jika disimpan di dalam sebuah variabel
var tampilPesan = function (nama){
    alert("halo " + nama);
}

// PERBEDAAN LEBIH LANJUT ANTARA FUNCTION DECLARATION DAN FUNCTION EXPRESSION
// FUNCTION DECLARATION
/*
- lebih fleksibel karena kita dapat tulis di manapun
    maksudnya kita bisa tulis deklarasi function sebelum atau sesudah pemanggilan function. ini terjadi karena di JS ada yg namanya "hoisting" yg membuat kita lebih fleksibel dalam membuat function declaration
- mudah dipahami pemula
*/

// FUNCTION EXPRESSION
/*
- harus didefinisikan terlebihdahulu, tidak boleh dipanggil lalu dideklarasikan
- lebih powerfull
    karena didalamnya kita dapat membuat function expression ini sebagai closure
    bisa jg sebagai argumen untuk function lain
    function expression bisa dibuat sebagai IIFE(Immidiately Invoked Function Expression)
*/

// PILIH YG MANA ?
// sama saja, gunakan yg manapun sesuai keadaannya nanti 