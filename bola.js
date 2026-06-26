const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan jari-jari: ', (r) => {

    let volume = (4 / 3) * 3.14 * r * r * r;
    let luas = 4 * 3.14 * r * r;

    console.log('Volume Bola = ' + volume);
    console.log('Luas Permukaan Bola = ' + luas);

    rl.close();
});