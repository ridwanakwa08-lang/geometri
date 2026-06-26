const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Masukan sisi persegi; ', (s) => {
    const luas = s ** 2;
    const keliling = 4 * s;

    console.log(`Luas Persegi = ${luas}`);
    console.log(`Keliling Persegi = ${keliling}`);

    rl.close();
});