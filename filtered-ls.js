// Use the file system module to read directory contents asynchronously.
const fs = require('fs');

// The first argument is the directory and the second is the desired extension.
let args = process.argv.slice(2);

fs.readdir(args[0], (err, files) =>
{
    // Stop and report filesystem errors rather than trying to filter missing data.
    if(err)
    {
        return console.log(err);
    }
    else
    {
        // Check each name and include only files with the requested suffix.
        files.forEach(file =>
        {
            if(file.endsWith("." + args[1]))
            {
                console.log(file);
            }
        });
    }
});

