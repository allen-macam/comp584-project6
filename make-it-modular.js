// Import the exercise-specific module instead of repeating its filesystem logic here.
const mymodule = require('./mymodule');

let args = process.argv.slice(2);

// Pass the directory, extension, and callback through to the module.
mymodule(args[0], args[1], (err, files) =>
{
    if(err)
    {
        console.log(err);
    }
    else
    {
        // Print one matching filename per line.
        files.forEach(file =>
        {
            console.log(file);
        });
    }
});