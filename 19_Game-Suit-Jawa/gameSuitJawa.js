var tanya = true;
while (tanya){ // kita lakukan perulangan agar tidak perlu refresh browser saat ingin bermain game suit lagi 
    // - menangkap pilihan player
    var p = prompt("pilih : gajah, semut, orang");


    // - menangkap pilihan player
    // - membangkitkan bilangan random
    var comp = Math.random();
    // CATATAN : ini artinya kita memanggil library dari JS dengan nama Math lalu memanggil method/fungsinya dengan nama random
    // CATATAN : artinya kita akan membangkitkan bilangan random dari 0 - 1


    // - sekarang kita tentukan jika angkanya berapa, maka comp akan memilih antara gajah, semut, orang
    if(comp < 0.34) {
        comp = "gajah";
    }else if (comp >= 0.34 && comp < 0.67){
        comp = "semut";
    }else {
        comp = "orang";
    }


    // - menentukan rules
    var hasil = "";
    if (p == comp) {
        hasil = "HASIL SERI !";
    }else if (p == "gajah"){
        /*
        if (comp == "orang"){
            hasil = "KAMU MENANG !";
        }else if (comp == "semut"){ // CATATAN : bisa juga hanya menggunakan else karena sisa pilihan semut yg belum di masukkan
            hasil = "KAMU KALAH !";
        }
        // CATATAN : karena cuma 2 pilihan maka kita bisa menggunakan operator ternary
        */
        hasil = (comp == "orang") ? "KAMU MENANG !" : "KAMU KALAH !";
    }else if (p == orang){
        hasil = (comp == "gajah") ? "KAMU KALAH !" : "KAMU MENANG !";
    }else if (p == "semut"){
        hasil = (comp == "orang") ? "KAMU KALAH !" : "KAMU MENANG !";
    }else {
        hasil = "Anda memasukkan pilihan yg salah";
    }


    // - tampilkan hasil
    alert("kamu memilih : " + p + " dan komputer memilih : " + comp + "\nmaka hasilnya adalah : " + hasil);

    tanya = confirm("mau main game lagi ? ");
}

// tampilan jika looping dihentikan dan permainan berakhir
alert("TERIMA KASIH TELAH BERMAIN !"); 