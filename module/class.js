class Kalkulator {
    
    hitung(operasi, a, b) {
        switch (operasi) {
            case 'tambah':
                return a + b;
            case 'kurang':
                return a - b;
            case 'bagi':
                return a / b;
            case 'kali':
                return a * b;
            default:
                // throw new Error(`Operasi $(operasi) belum didukung`)
                // console.log('Operasi $(operasi)belum didukung')
                return `Operasi ${operasi}belum didukung`
                // break
        }
    }



//additional function
modulo(a,b) {
    return a % b;
    }
}

module.exports = {
    Kalkulator
}

// const a = 10;
// const b = 2;
// const kalkulator = new Kalkulator()
// console.log(kalkulator.hitung('tambah', a, b)); //
// // console.log(kalkulator.hitung('modulo', a, b)); //
// console.log(kalkulator.modulo(a,b));

// let modulo = new Kalkulator('module', a, b) //error
// tambah.modulo()

// console.log(tambah, modulo); 