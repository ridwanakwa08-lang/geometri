const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan diagonal 1 (d1): ', (d1) => {
    rl.question('Masukkan diagonal 2 (d2): ', (d2) => {
        rl.question('Masukkan sisi (s): ', (s) => {

            let luas = 0.5 * Number(d1) * Number(d2);
            let keliling = 4 * Number(s);

            console.log("Luas Belah Ketupat = " + luas);
            console.log("Keliling Belah Ketupat = " + keliling);

            rl.close();
        });
    });
});