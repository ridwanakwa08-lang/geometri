const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukkan alas (a): ', (a) => {
    rl.question('Masukkan tinggi (t): ', (t) => {
        rl.question('Masukkan sisi miring (b): ', (b) => {

            let luas = a * t;
            let keliling = 2 * (Number(a) + Number(b));

            console.log("Luas Jajar Genjang = " + luas);
            console.log("Keliling Jajar Genjang = " + keliling);

            rl.close();
        });
    });
});