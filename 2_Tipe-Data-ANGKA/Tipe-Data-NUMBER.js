/*
Tipe Data NUMBER pada JS tidak ada yang namannya integer atau bilangan bulat, yang ada adalah floating point atau pecahan
ukuran angka yang bisa ditampung oleh JS adalah 64-bit

CATATAN : JANGAN PERNAH MEMASUKKAN ANGKA KE DALAM JS DENGAN AWALAN 0 dan 0x
CONTOH :
-jika kita memasukkan angka 022 di console maka nanti hasilnya akan 18, itu terjadi karena jika kita akan memasukkan angka dengan awalan 0 maka js akan menganggapnya sebagai bilangan oktal(bilangan berbasis 8)
-jika diawali dengan 0x, maka js akan menganggapnya sebagai bil hexadesimal(bilangan berbasis 16)

ada beberapa angka yg dapat kita simpan dengan JS
- angka tanpa desimal atau int
contoh : 10 , 1500 , 123456
CATATAN : JS bisa membaca bilangan bulat tetapi HANYA SAMPAI 15 DIGIT, jika lebih, maka JS akan membulatkan pecahan tersebut

- angka dengan desimal
contoh : 3.14 , 0.5 , 100.00
CATATAN : hati-hati saat menjumlahkan bilangan pecahan karena kadang2 kurang akurat

- eksponen nilai sangat besar atau sangat kecil
contoh :
jika kita menuliskan 123e5 maka akan menghasilkan 12300000
jika kita menuilskan 123e-5 maka akan menghasilkan 0.00123

- bilangan negatif
contoh : -23 , -24

- Infinity //huruf i nya besar atau kapital
contoh : hasil dari 2/0

- -Infinity // huruf i nya besar atau kapital
contoh : hasil dari 2/-0

- NaN (Not a Number)
contoh : 
hasil dari 0/0
hasil dari pembagian angka dengan string 10/"angka"
CATATAN : hati2 saat membagi angka dengan string tetapi didalam stringnya adalah angka, JS angakn menganggap string yg isinya angka tersebut sebagai angka dan akan melakukan perhitungan sebagaimana perhitungan biasanya
*/