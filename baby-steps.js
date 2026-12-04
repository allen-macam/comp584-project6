// Read only command-line arguments, excluding "node" and the script name.
let args = process.argv.slice(2);

let sum = 0;

// Convert each argument while iterating because process.argv entries are strings.
for (let i = 0; i < args.length; i++)
{
    sum += Number(args[i]);
}

// Print the final numeric total to standard output.
console.log(sum);



