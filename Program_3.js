// Elishadie Alemayehu
// Program #3: Letter Frequency & First Repeat

const readlineSync = require("readline-sync");

let input = readlineSync.question("Enter a string: ");
let text = input.toLowerCase(); 

let freq = {};        
let seen = {};        
let firstRepeat = ""; 

for (let char of text) {
    if (char >= 'a' && char <= 'z') {

        // Count frequency
        if (!freq[char]) {
            freq[char] = 1;
        } else {
            freq[char] += 1;
        }
        if (seen[char] && firstRepeat === "") {
            firstRepeat = char;
        }

        seen[char] = true;
    }
}

console.log("Letter frequencies:");
for (let letter in freq) {
    console.log(letter + ": " + freq[letter]);
}

if (firstRepeat === "") {
    console.log("First repeated letter: None");
} else {
    console.log("First repeated letter: " + firstRepeat);
}