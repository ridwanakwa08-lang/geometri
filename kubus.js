const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Panjang sisi: ", (s) => {
    console.log("Volume = " + (s * s * s));
    console.log("Luas Permukaan = " + (6 * s * s));
    rl.close();
});