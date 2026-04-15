// Elishadie Alemayehu
// Program #4: Fixed Even Number Counter

const readlineSync = require('readline-sync');

let start = parseInt(readlineSync.question("Enter start number: "));
//Fixed: converted the input to a number instead of a string

let end = parseInt(readlineSync.question("Enter end number: "));
//Fixed: converted the input to a number instead of a string

let count = 0;
for (let i = start; i <= end; i++) {
    if (i % 2 === 0) {
        //Fixed: Can't divide with / changed to %.
        count += 1;
        // Fixed: Changed from this =+ to += to add 1 to the count.
        
    }
}
console.log("Even numbers between " + start + " and " + end + ": " + count);