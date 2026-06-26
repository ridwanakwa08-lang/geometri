const prompt = require('prompt-sync')();

let d1 = Number(prompt('Masukkan diagonal 1: '));
let d2 = Number(prompt('Masukkan diagonal 2: '));
let p = Number(prompt('Masukkan sisi p: '));
let q = Number(prompt('Masukkan sisi q: '));

let luas = (d1 * d2) / 2;
let keliling = 2 * (p + q);

console.log('Luas = ' + luas);
console.log('Keliling = ' + keliling);