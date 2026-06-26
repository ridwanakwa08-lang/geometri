const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan sisi a: ', (a) => {
    rl.question('Masukkan sisi b: ', (b) => {
    rl.question('Masukkan tinggi: ', (t) => {
    rl.question('Masukkan sisi c: ', (c) => {
    rl.question('Masukkan sisi d: ', (d) => {

        let luas = ((Number(a) + Number(b)) * Number(t)) / 2;
        let keliling = Number(a) + Number(b) + Number(c) + Number(d);

        console.log('Luas = ' + luas);
        console.log('Keliling = ' + keliling);

            rl.close();
                });
            });
        });
    });
});