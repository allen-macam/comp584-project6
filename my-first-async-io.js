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
        count = data.split('\n').length - 1;
        console.log(count);
    }
});