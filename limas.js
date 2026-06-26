const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan luas alas: ', (la) => {
    rl.question('Masukkan tinggi limas: ', (t) => {
        rl.question('Masukkan luas selubung: ', (ls) => {

            let volume = (la * t) / 3;
            let luas = Number(la) + Number(ls);

            console.log('Volume Limas = ' + volume);
            console.log('Luas Permukaan = ' + luas);

            rl.close();
        });
    });
});