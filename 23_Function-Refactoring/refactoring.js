// REFACTORING adalah sebuah proses mengubah kode agar menjadi lebih 'baik' tanpa mengubah fungsionalitasnya

// KENAPA MELAKUKAN REFACTORING ??
/*
- Redability yaitu kemudahan dalam membaca program karena program yg baik adalah program yg tidak hanya mudah dibaca oleh pembuatnya tetapi jg oleh orang lain
- DRY (Don't Repeat Yourself). ini kaitannya dengan duplikasi kode, bisa penggunaan variable yg berlebihan, efisiensi penggunaan function, method, atau yg lainnya
- Testability yaitu penulisan kode agar mudah saat nanti melakukan pengujian
- Performance yaitu bagaimana kita dapat menulis kode yg dapat meningkatkan performa dari programnya. contoh : saat menggunakan looping dengan baik, penggunaan tipe data yg tepat, atau pengalokasian memori yg efective pd bhs pemrograman tertentu
- Maintainability yaitu bagaimana program kita nantinya dapat lebih mudah dikelola ataupun dikembangkan 
*/


// REFACTORING SEDERHANA
/*
// SEBELUM DI REFACTORING
function jumlahVolumeDuaKubus(a,b){
    var total;
    var volumeA;
    var volumeB;

    volumeA = a*a*a;
    volumeB = b*b*b;

    total = volumeA + volumeB;

    return total;
}
*/
// alert(jumlahVolumeDuaKubus(2,3));

// SETELAH DI REFACTORING
function jumlahVolumeDuaKubus(a,b){
    return a*a*a + b*b*b;
}
alert(jumlahVolumeDuaKubus(2,3));


// PENTING : PELAJARI REFACTORING LAGI