//  Elishadie Alemayehu
// Program #1: Detect Prime Gaps

const readlineSync = require("readline-sync");

let n = parseInt(readlineSync.question("Enter a positive number (<= 1000): "));
// Basic validation to make sure the number is valid
while (isNaN(n) || n <= 0 || n > 1000) {
    n = parseInt(readlineSync.question("Invalid. Enter a positive number (<= 1000): "));
}

// Simple prime checker
function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) {
            return false; // Not prime
        }
    }
    return true; // Prime
}

// Build list of primes
let primes = [];
for (let i = 2; i <= n; i++) {
    if (isPrime(i)) {
        primes.push(i);
    }
}

console.log("Primes up to " + n + ": " + JSON.stringify(primes));

// Find gaps between primes
let gaps = [];
for (let i = 0; i < primes.length - 1; i++) {
    let gap = primes[i + 1] - primes[i];
    gaps.push(gap);
}

// Largest gap and where it happens
let largestGap = Math.max(...gaps);
let index = gaps.indexOf(largestGap);
let firstPrime = primes[index];
let secondPrime = primes[index + 1];

// Average gap
let avgGap = gaps.reduce((a, b) => a + b, 0) / gaps.length;

console.log("The largest gap is " + largestGap + ", between " + firstPrime + " and " + secondPrime);
console.log("The average gap is " + avgGap.toFixed(2));