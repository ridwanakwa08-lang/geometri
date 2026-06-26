const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan luas alas: ', (la) => {
    rl.question('Masukkan keliling alas: ', (ka) => {
        rl.question('Masukkan tinggi prisma: ', (t) => {

            let volume = la * t;
            let luas = (2 * la) + (ka * t);

            console.log('Volume Prisma = ' + volume);
            console.log('Luas Permukaan = ' + luas);

            rl.close();
        });
    });
});