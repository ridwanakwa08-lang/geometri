const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan jari-jari: ', (r) => {
    rl.question('Masukkan tinggi: ', (t) => {

        let v = 3.14 * r * r * t;
        let l = 2 * 3.14 * r * (Number(r) + Number(t));

        console.log('Volume = ' + v);
        console.log('Luas Permukaan = ' + l);

        rl.close();
    });
});