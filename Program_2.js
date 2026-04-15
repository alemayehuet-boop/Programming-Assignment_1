// Elishadie Alemayehu
// Program #2: Fibonacci Filter

const readlineSync = require("readline-sync");

let n = parseInt(readlineSync.question("Enter how many Fibonacci numbers to generate: "));
while (isNaN(n) || n <= 0) {
    n = parseInt(readlineSync.question("Invalid. Enter a number greater than 0: "));
}

let fib = [0, 1];
for (let i = 2; i < n; i++) {
    let nextNum = fib[i - 1] + fib[i - 2];
    fib.push(nextNum);
}

let oddNumbers = [];
for (let num of fib.slice(0, n)) {
    if (num % 2 !== 0) {
        oddNumbers.push(num);
    }
}
console.log("Full sequence: " + JSON.stringify(fib.slice(0, n)));
console.log("Odd Fibonacci numbers: " + JSON.stringify(oddNumbers));