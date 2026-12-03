const fs = require('fs');

let args = process.argv.slice(2);

fs.readdir(args[0], (err, files) =>
{
    if(err)
    {
        return console.log(err);
    }
    else
    {
        files.forEach(file =>
        {
            if(file.endsWith("." + args[1]))
            {
                console.log(file);
            }
        });
    }
});

