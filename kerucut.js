const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan jari-jari: ', (r) => {
    rl.question('Masukkan tinggi: ', (t) => {

        let s = Math.sqrt((r * r) + (t * t));
        let volume = (3.14 * r * r * t) / 3;
        let luas = 3.14 * r * (Number(r) + s);

        console.log('Volume Kerucut = ' + volume);
        console.log('Luas Permukaan = ' + luas);

        rl.close();
    });
});