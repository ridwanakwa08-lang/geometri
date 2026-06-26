const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan alas: ', (a) => {
    rl.question('Masukkan tinggi: ', (t) => {
        rl.question('Masukkan sisi kedua: ', (b) => {
            rl.question('Masukkan sisi ketiga: ', (c) => {

                let luas = a * t / 2;
                let keliling = Number(a) + Number(b) + Number(c);

                console.log('Luas Segitiga = ' + luas);
                console.log('Keliling Segitiga = ' + keliling);

                rl.close();
            });
        });
    });
});