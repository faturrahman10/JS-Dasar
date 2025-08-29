/*
tipe data string pada js digunakan untuk merepresentasikan data tekstual/plain text

string ditulis didalam sebuah kutip 2 ataupun kutip 1
contoh :
"fatur" atau 'fatur'

kita bisa menggunakan kutip 1 jika didalam string terdapat kata dengan menggunakan kutip 2,
contoh : 'besok akan dilakukan "Gerakan Gotong Royong"'
beigtupun sebaliknya, kita bisa menggunakan kutip 2 jika didlama string terdapat kata dengan menggunakan kutip 1
contoh : "besok hari Jum'at"

tetapi jika didalam string terdapat kata dengan menggunakan kutip 1 dan kutip 2 maka kita membutuhkan escape character
escape character digunakan untuk menampilkan sebuah character yg diinterpretasikan berbeda dalam sebuah bhs pemrograman
contoh : seperti penggunaan kutip didalam string tadi

untuk menuliskan kutip sebagai didalam string maka kita dapat menulisnya dengan cara \" atau \'
contoh : 
"besok akan dilakukan \"gerakan gotong royong\""
atau
'besok hari jum\'at'

contoh escape character lainnya
- \0 untuk karakter NULL
- \' untuk '
- \" untuk "
- \\ untuk \
- \n untuk new line / baris baru 
- \t untuk tab
- \b untuk backspace
- \uxxxx untuk unicode atau menampilkan simbol

didalam string terdapat concatenation atau kon katenasi +
digunakan untuk menggabungkan 2 atau lebih string
contoh :
"fatur rahman" + "sedang" + "belajar"

kita juga bisa membandingkan 2 buah stirng dengan menggunakan operator == atau ===
ini digunakan untuk membandingkan apakah string itu sama atau tidak
CATATAN : di JS string yg huruf besar, berbeda dengan huruf kecil

.length
disalam string terdapat sebuah fungsi untuk menghitung panjang string yaitu .length 
contoh :
"fatur rahman".length
maka outputnya akan menghasilkan 12, karena didalam string terdapat 12 charecter
CATATAN : spasi juga dihitung sebagai character
*/