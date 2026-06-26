const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan panjang: ', (p) => {
    rl.question('Masukkan lebar: ', (l) => {
        rl.question('Masukkan tinggi: ', (t) => {

            let volume = p * l * t;
            let luas = 2 * ((p * l) + (p * t) + (l * t));

            console.log('Volume Balok = ' + volume);
            console.log('Luas Permukaan = ' + luas);

            rl.close();
        });
    });
});