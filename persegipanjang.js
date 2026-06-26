const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan panjang: ', (p) => {
    rl.question('Masukkan lebar: ', (l) => {

        let luas = p * l;
        let keliling = 2 * (Number(p) + Number(l));

        console.log("Luas Persegi Panjang = " + luas);
        console.log("Keliling Persegi Panjang = " + keliling);

        rl.close();
    });
});