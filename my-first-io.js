const fs = require('fs');

let count = 0;

let text = fs.readFileSync(process.argv[2], 'utf8')

count = text.split('\n').length - 1;
console.log(count);
    