// Read a file asynchronously and count newline characters.
const fs = require('fs');

let count = 0;

fs.readFile(process.argv[2], 'utf8', (err, data) =>
{
    if(err)
    {
        return console.log(err);
    }
    else
    {
        // A trailing newline yields one newline count after subtracting the final split element.
        count = data.split('\n').length - 1;
        console.log(count);
    }
});