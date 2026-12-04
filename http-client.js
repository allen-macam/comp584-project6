// The HTTP module provides the client and server APIs used in this exercise.
const http = require('http');

// The URL to request is supplied as the first command-line argument.
const args = process.argv.slice(2);

// Start a GET request and handle its streaming response.
http.get(args[0], response =>
{
    // Decode incoming bytes as text instead of returning Buffer objects.
    response.setEncoding('utf8');

    // Report response-stream errors to the error output.
    response.on('error', err =>
    {
        console.error(err);
    });

    // Print each incoming data chunk as soon as it arrives.
    response.on('data', data =>
    {
        console.log(data);
    });
});