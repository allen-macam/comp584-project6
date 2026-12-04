// Use synchronous file access to read the complete file before counting.
const fs = require('fs');

let count = 0;

let text = fs.readFileSync(process.argv[2], 'utf8')

// Split on newline boundaries and subtract the trailing empty split entry.
count = text.split('\n').length - 1;
console.log(count);
    