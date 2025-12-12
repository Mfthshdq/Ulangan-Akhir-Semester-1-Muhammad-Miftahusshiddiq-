/**
 * 
 * Untuk yang ini jangan pakai AI
 * 
 */

const gender = "M"

if (gender == "M") {
    gender = "Laki-Laki"
}else if (gender == "F") {
    gender = "Perempuan"
} else {
    gender = "Tidak di temukan"
}

console.log(gender);


//Jawablah menggunakan comment kenapa kode diatas tidak mengeluarkan output yang diharapkan

/**
 * Jadi Kenapa kode diatas tidak mengeluarkan output yang diharapkan adalah karena variabel tersebut tidak
 * dapat digunakan pada kondisi if else karena variabel tersebut dideklarasikan menggunakan const yang artinya nilainya
 * tidak dapat diubah setelah diinisialisasi. Pada kode diatas, terdapat upaya untuk mengubah nilai variabel gender
 * di dalam blok if dan else if, yang menyebabkan error karena const tidak mengizinkan perubahan nilai.
 * 
 * Untuk memperbaiki kode tersebut, kita dapat mengganti deklarasi variabel dari const menjadi let atau var,
 * sehingga nilainya dapat diubah sesuai dengan kondisi yang diberikan.
 */