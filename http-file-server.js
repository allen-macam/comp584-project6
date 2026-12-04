// Combine an HTTP server with a readable file stream.
const http = require('http');
const fs = require('fs');
const args = process.argv.slice(2);

// Create the server once, then stream the requested file for every request.
const server = http.createServer((req, res) =>
{
    // Piping connects file reads directly to the HTTP response.
    fs.createReadStream(args[1]).pipe(res);

});

// Arguments are: the listening port, followed by the file path.
server.listen(Number(args[0]));